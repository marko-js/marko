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
			const unit = "km";
			_await($scope1_id, "#text/0", resolveAfter("x", 1), (v) => {
				const $scope2_id = _scope_id();
				_html(`<em>${_text_mark($scope2_id, "#text/0", $global$1.brand + unit + v, $scope0_page)}</em>`);
				_fill_global_subscribe("__tests__/template.marko/global/$global_brand#3", $scope2_id, 1);
				_scope($scope2_id, { v }, "__tests__/template.marko", "5:4", { v: "5:10" });
			}, $scope0_page, 1, 0, 0, 0);
			_scope($scope1_id, { unit: $scope0_page && unit }, "__tests__/template.marko", "3:2", { unit: "4:10" });
			return 0;
		}
	}, $scope0_id, "#text/0");
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/open#1", open);
	_scope($scope0_id, { open }, "__tests__/template.marko", 0, { open: "2:6" });
}, 1);
