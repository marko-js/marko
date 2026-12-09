// tags/label.marko
const $template$1 = "<em> </em>";
const $setup$2 = [[]];
_shells({ b: "b;D ;<em> </em>" });
var label_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<em>${_text_mark($scope0_id, "a", input.text, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</em>`);
	_scope($scope0_id, {});
});

// tags/rows.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({
	c: "c;b%;<!><!><!>",
	c1: [[
		[],
		[],
		["a>", $setup$2]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l")};${$template$1}`]
});
var rows_default = _template("c", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	_for_of([1, 2], (item, i) => {
		const $scope1_id = _scope_id();
		const $childScope = _peek_scope_id($scope1_id, "a", 0);
		label_default({ text: $global$1.brand + i });
		_patch_child_end();
		_fill_global_subscribe("c0", $scope0_id);
		_scope($scope1_id, {
			M: _unfilled_if() && i,
			a: _existing_scope($childScope)
		});
	}, 0, $scope0_id, "a", 1, 1, 1, 0, 0, "c1", 0, 0);
	_scope($scope0_id, {});
});

// template.marko
const $setup = [
	[],
	["a0"],
	["b>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => ` b/${_w0}&%c`)("b%c")};${((_w0) => `<button class=toggle>toggle</button>${_w0}<!><!>`)($template)}`] });
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let open = true;
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "a")}`);
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	rows_default({});
	_patch_child_end();
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_patch_child(1);
			rows_default({});
			_patch_child_end();
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "c");
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", open);
	_scope($scope0_id, {
		d: open,
		b: _existing_scope($childScope)
	});
}, 1);
