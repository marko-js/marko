// tags/wrap.marko
const $template$1 = "<div><!></div>";
const $walks$1 = "D%l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/wrap.marko": "__tests__/tags/wrap.marko;D%;<div><!></div>" });
var wrap_default = _template("__tests__/tags/wrap.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div>");
	_dynamic_tag($scope0_id, "#text/0", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</div>");
	_scope($scope0_id, {}, "__tests__/tags/wrap.marko", 0);
});

// template.marko
const $template = "<!><!><button class=toggle>toggle</button>";
const $walks = "b%b b";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;b%b ;<!><!><button class=toggle>toggle</button>" });
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	let open = true;
	const Panel = { content: _content("__tests__/template.marko/content#1", ({ unit }) => {
		const $scope1_id = _scope_id();
		const $Panel_content__unit__closures = new Set();
		const $scope1_reason = _scope_reason();
		_set_scope_reason(0);
		const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
		wrap_default({ content: _content("__tests__/template.marko/content#2", () => {
			const $scope3_reason = _scope_reason();
			const $scope3_id = _scope_id(), $scope3_page = _page_render();
			_html(`<em>${_text_mark($scope3_id, "#text/0", $global$1.brand + unit, 1, 4, 0)}</em>`);
			_fill_global_subscribe("__tests__/template.marko/global/$global_brand#5", $scope3_id);
			_scope($scope3_id, { _: $scope3_page && _unfilled_if() && _scope_with_id($scope1_id) }, "__tests__/template.marko", "3:4");
		}, $scope1_id) });
		_patch_child_end();
		_scope($scope1_id, {
			unit: _unfilled_if() && unit,
			"#childScope/0": _existing_scope($childScope)
		}, "__tests__/template.marko", "2:2", { unit: "2:17" });
	}, $scope0_id) };
	_if(() => {
		if (open) {
			const $scope2_id = _scope_id();
			_set_scope_reason(0);
			_patch_child(1, "#childScope/0");
			Panel.content({ unit: "km" });
			_patch_child_end();
			_scope($scope2_id, {}, "__tests__/template.marko", "5:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, 1, 0, 0, 1);
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/open#4", open);
	_scope($scope0_id, { open }, "__tests__/template.marko", 0, { open: "1:6" });
}, 1);
