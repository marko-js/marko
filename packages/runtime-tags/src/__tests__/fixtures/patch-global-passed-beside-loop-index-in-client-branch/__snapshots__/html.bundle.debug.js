// tags/label.marko
const $template$2 = "<em> </em>";
const $walks$2 = "D l";
const $setup$2 = [[]];
_shells({ "__tests__/tags/label.marko": "__tests__/tags/label.marko;D ;<em> </em>" });
var label_default = _template("__tests__/tags/label.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<em>${_text_mark($scope0_id, "#text/0", input.text, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</em>`);
	_scope($scope0_id, {}, "__tests__/tags/label.marko", 0);
});

// tags/rows.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/rows.marko": "__tests__/tags/rows.marko;b%;<!><!><!>",
	"__tests__/tags/rows.marko/shell#0": [[
		[],
		[],
		["#childScope/0>", $setup$2]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l")};${$template$2}`]
});
var rows_default = _template("__tests__/tags/rows.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	_for_of([1, 2], (item, i) => {
		const $scope1_id = _scope_id();
		const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
		label_default({ text: $global$1.brand + i });
		_patch_child_end();
		_fill_global_subscribe("__tests__/tags/rows.marko/global/$global_brand#1", $scope0_id);
		_scope($scope1_id, {
			"#LoopKey": _unfilled_if() && i,
			"#childScope/0": _existing_scope($childScope)
		}, "__tests__/tags/rows.marko", "1:2", { "#LoopKey": "1:12" });
	}, 0, $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/tags/rows.marko/shell#0", 0, 0);
	_scope($scope0_id, {}, "__tests__/tags/rows.marko", 0);
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button class=toggle>toggle</button>${_w0}<!><!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&%c`)("b%c");
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/1>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => ` b/${_w0}&%c`)("b%c")};${((_w0) => `<button class=toggle>toggle</button>${_w0}<!><!>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let open = true;
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	rows_default({});
	_patch_child_end();
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_patch_child(1, "#childScope/0");
			rows_default({});
			_patch_child_end();
			_scope($scope1_id, {}, "__tests__/template.marko", "4:2");
			return 0;
		}
	}, $scope0_id, "#text/2");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/open#1", open);
	_scope($scope0_id, {
		open,
		"#childScope/1": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { open: "1:6" });
}, 1);
