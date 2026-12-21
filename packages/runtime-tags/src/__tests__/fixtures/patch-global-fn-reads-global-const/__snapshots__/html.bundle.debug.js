// template.marko
const $template = "<!><!><button class=toggle>toggle</button>";
const $walks = "b%b b";
const $setup = [[], ["__tests__/template.marko/effect#1"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#1;b%b ;<!><!><button class=toggle>toggle</button>" });
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	let open = true;
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			const unit = $global$1.unit;
			const fmt = _bind_resume((b) => b + unit, "__tests__/template.marko/fn/$fmt#0", $scope1_id);
			_html(`<em>${_text_mark($scope1_id, "#text/0", fmt($global$1.brand), $scope0_page)}</em>`);
			_fill_global_subscribe("__tests__/template.marko/global/$global_unit#3", $scope1_id);
			_fill_global_subscribe("__tests__/template.marko/global/$global_brand#4", $scope1_id, 1);
			_scope($scope1_id, {
				unit: $scope0_page && unit,
				fmt: $scope0_page && fmt
			}, "__tests__/template.marko", "2:2", {
				unit: "3:10",
				fmt: "4:10"
			});
			return 0;
		}
	}, $scope0_id, "#text/0", 1, 1, 0, 0, 1);
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_patch_let($scope0_id, "__tests__/template.marko/fill/open#2", open);
	_scope($scope0_id, { open }, "__tests__/template.marko", 0, { open: "1:6" });
}, 1);
