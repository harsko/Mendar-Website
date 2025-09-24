// interfaces.ts
export interface DataItem {
  id: string;
  data_type: "string" | "integer" | "image" | "url" | "html";
  value: string;
}

export interface SectionOneTitleItem extends DataItem {
  data_type: "string";
}

export interface AllData {
  [key: string]: DataItem | DataItem[];

  // Section One
  section_one_global_ratings_count: DataItem;
  section_one_global_ratings_icon: DataItem;
  logo: DataItem;
  section_one_completed_services_count: DataItem;
  section_one_completed_services_icon: DataItem;
  section_one_providers_count: DataItem;
  section_one_providers_icon: DataItem;
  section_one_main_image: DataItem;
  section_one_button2_url: DataItem;
  section_one_button1_url: DataItem;
  section_one_global_ratings_text: DataItem;
  section_one_completed_services_text: DataItem;
  section_one_providers_text: DataItem;
  section_one_button2_text: DataItem;
  section_one_button1_text: DataItem;
  section_one_title: SectionOneTitleItem[];

  // Footer
  footer_text: DataItem;

  // Section Six
  section_six_main_image: DataItem;
  section_six_provider_app_store: DataItem;
  section_six_provider_app_google_play: DataItem;
  section_six_user_app_store: DataItem;
  section_six_user_app_google_play: DataItem;
  section_six_provider_app_title: DataItem;
  section_six_user_app_title: DataItem;
  section_six_title: DataItem;

  // Section Five
  section_five_group3_icon: DataItem;
  section_five_group2_icon: DataItem;
  section_five_group1_icon: DataItem;
  section_five_group3_description: DataItem;
  section_five_group3_title: DataItem;
  section_five_group2_description: DataItem;
  section_five_group2_title: DataItem;
  section_five_group1_description: DataItem;
  section_five_group1_title: DataItem;
  section_five_sub_title: DataItem;
  section_five_title: DataItem;

  // Section Four
  section_four_group3_icon: DataItem;
  section_four_group2_icon: DataItem;
  section_four_group1_icon: DataItem;
  section_four_note: DataItem;
  section_four_group3_description: DataItem;
  section_four_group3_title: DataItem;
  section_four_group2_description: DataItem;
  section_four_group2_title: DataItem;
  section_four_group1_description: DataItem;
  section_four_group1_title: DataItem;
  section_four_sub_title: DataItem;
  section_four_title: DataItem;

  // Section Three
  section_three_sub_title: DataItem;
  section_three_title: DataItem;

  // Section Two
  section_two_title: DataItem;
}
