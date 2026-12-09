// template.marko
const $template = "<!><!><button class=toggle>toggle</button>";
const $walks = "b%b b";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0;b%b ;<!><!><button class=toggle>toggle</button>" });
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	let open = true;
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			const name = $global$1.brand;
			const unit = $global$1.unit;
			_html(`<em>${_text_mark($scope1_id, "#text/0", name + unit, $scope0_page)}</em>`);
			_fill_global_subscribe("__tests__/template.marko_1_$global_brand#0:6", $scope1_id);
			_fill_global_subscribe("__tests__/template.marko_1_$global_unit#0:8", $scope1_id);
			_scope($scope1_id, {
				name: $scope0_page && name,
				unit: $scope0_page && unit
			}, "__tests__/template.marko", "2:2", {
				name: "3:10",
				unit: "4:10"
			});
			return 0;
		}
	}, $scope0_id, "#text/0", 1, 1, 0, 0, 1);
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_open#2/fill", open);
	_scope($scope0_id, { open }, "__tests__/template.marko", 0, { open: "1:6" });
}, 1);
