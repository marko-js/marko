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
			const unit = "km";
			_await($scope1_id, "#text/0", resolveAfter($global$1.brand + unit, 1), (v) => {
				const $scope2_id = _scope_id();
				_html(`<em>${_text_mark($scope2_id, "#text/0", v, $scope0_page)}</em>`);
				_scope($scope2_id, {}, "__tests__/template.marko", "5:4");
			}, $scope0_page, 1, 0, 0, 0, 0, 1);
			_fill_global_subscribe("__tests__/template.marko_1_$global_brand#0:9_unit#1", $scope1_id);
			_scope($scope1_id, { unit: $scope0_page && unit }, "__tests__/template.marko", "3:2", { unit: "4:10" });
			return 0;
		}
	}, $scope0_id, "#text/0");
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_open#2/fill", open);
	_scope($scope0_id, { open }, "__tests__/template.marko", 0, { open: "2:6" });
}, 1);
