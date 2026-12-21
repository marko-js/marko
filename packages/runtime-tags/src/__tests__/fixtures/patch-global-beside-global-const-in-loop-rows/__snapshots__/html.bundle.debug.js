// template.marko
const $template = "<!><!><button class=toggle>toggle</button>";
const $walks = "b%b b";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;b%b ;<!><!><button class=toggle>toggle</button>" });
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	let open = true;
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			const unit = $global$1.unit;
			_for_of([1, 2], (i) => {
				const $scope2_id = _scope_id();
				_html(`<em>${_text_mark($scope2_id, "#text/0", $global$1.brand + unit, $scope0_page)}</em>`);
				_fill_global_subscribe("__tests__/template.marko/global/$global_brand#3", $scope2_id, 1);
				_scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "4:4");
			}, 0, $scope1_id, "#text/0", $scope0_page, 0, 0, 0, 1);
			_fill_global_subscribe("__tests__/template.marko/global/$global_unit#2", $scope1_id);
			_scope($scope1_id, { unit: $scope0_page && unit }, "__tests__/template.marko", "2:2", { unit: "3:10" });
			return 0;
		}
	}, $scope0_id, "#text/0");
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/open#1", open);
	_scope($scope0_id, { open }, "__tests__/template.marko", 0, { open: "1:6" });
}, 1);
