// template.marko
const $template = "<!><!><button class=toggle>toggle</button>";
const $walks = "b%b b";
const $setup = [[], ["__tests__/template.marko/effect#1"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#1;b%b ;<!><!><button class=toggle>toggle</button>" });
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	let open = true;
	const Panel = { content: _content("__tests__/template.marko/content#2", ({ unit }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		const fmt = _bind_resume((b) => b + unit, "__tests__/template.marko/fn/$fmt#0", $scope1_id);
		_html(`<em>${_text_mark($scope1_id, "#text/0", fmt($global$1.brand), 1, 4, 0)}</em>`);
		_fill_global_subscribe("__tests__/template.marko/global/$global_brand#4", $scope1_id);
		_scope($scope1_id, {
			unit: _unfilled_if() && unit,
			fmt: _unfilled_if() && fmt
		}, "__tests__/template.marko", "2:2", {
			unit: "2:17",
			fmt: "3:10"
		});
	}, $scope0_id) };
	_if(() => {
		if (open) {
			const $scope2_id = _scope_id();
			_set_scope_reason(0);
			_patch_child(0, "#childScope/0");
			Panel.content({ unit: "km" });
			_patch_child_end();
			_scope($scope2_id, {}, "__tests__/template.marko", "6:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, 1, 0, 0, 1);
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_patch_let($scope0_id, "__tests__/template.marko/fill/open#3", open);
	_scope($scope0_id, { open }, "__tests__/template.marko", 0, { open: "1:6" });
}, 1);
