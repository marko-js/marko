// template.marko
const $template = "<!><!><button class=toggle>toggle</button>";
const $walks = "b%b b";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko/shell#4": "__tests__/template.marko/shell#4;D ;<em> </em>",
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;b%b ;<!><!><button class=toggle>toggle</button>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	let open = true;
	const Panel = { content: _content("__tests__/template.marko/content#1", ({ unit }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_await($scope1_id, "#text/0", resolveAfter($global$1.brand + unit, 1), (v) => {
			const $scope3_id = _scope_id();
			_html(`<em>${_text_mark($scope3_id, "#text/0", v, 1, 4, 0)}</em>`);
			_scope($scope3_id, {}, "__tests__/template.marko", "4:4");
		}, 1, 0, 0, 4, 0);
		_fill_global_subscribe("__tests__/template.marko/global/$global_brand#3", $scope1_id);
		_scope($scope1_id, { unit: _unfilled_if() && unit }, "__tests__/template.marko", "3:2", { unit: "3:17" });
	}, $scope0_id) };
	_if(() => {
		if (open) {
			const $scope2_id = _scope_id();
			_set_scope_reason(0);
			_patch_child(0, "#childScope/0");
			Panel.content({ unit: "km" });
			_patch_child_end();
			_scope($scope2_id, {}, "__tests__/template.marko", "8:2");
			return 0;
		}
	}, $scope0_id, "#text/0");
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/open#2", open);
	_scope($scope0_id, { open }, "__tests__/template.marko", 0, { open: "2:6" });
}, 1);
