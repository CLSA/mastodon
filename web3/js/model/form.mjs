const classes = await import(`${CENOZO_URL}/js/model/form.mjs`);
const { CN_api } = await import(`${CENOZO_URL}/js/api.mjs`);
const { CN_session } = await import(`${CENOZO_URL}/js/session.mjs`);

export class CN_view_form extends classes.CN_view_form {
  #data_entry_url = null;
  #view_form_btn_el;

  /**
   * Extend parent method
   */
  update_element() {
    super.update_element();

    // only show the view data entry button if one exists
    this.constructor.set_hidden(this.#view_form_btn_el, null == this.#data_entry_url);
  }

  /**
   * Extend parent method
   */
  async on_load() {
    await super.on_load();

    // get the data-entry form ID
    const form_subject = `${this.get_property_value("name")}_form`;
    const response = await CN_api.get(
      `${this.get_model().get_view_url(null, "api")}/${form_subject}`,
      { select: { column: "id" } },
    );
    this.#data_entry_url = 0 < response.length ? `${form_subject}/view/${response[0].id}` : null;
  }

  /**
   * Extend parent method
   */
  _create_footer_element() {
    const footer_el = super._create_footer_element();
    const left_btn_group_el = footer_el.querySelector("div[name=left-btn-group]");

    // add the view_form action
    this.#view_form_btn_el = this.constructor.html(`
      <button
        name="view-form"
        type="button"
        class="btn btn-light btn-outline-primary d-none"
      >View in Data Entry</button>
    `);
    this.#view_form_btn_el.addEventListener("click", async () => {
      if (this.#data_entry_url) await CN_session.navigate_to(this.#data_entry_url);
    });
    left_btn_group_el.append(this.#view_form_btn_el);

    return footer_el;
  }

}
