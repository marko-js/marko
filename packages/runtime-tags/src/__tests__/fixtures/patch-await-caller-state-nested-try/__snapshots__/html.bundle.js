// tags/show-await.marko
const $template = "<!><!><!>";
const $setup$1 = [[["Pa", "b3"]]];
_shells({
	b1: "b1",
	b2: "b2;D ;<span> </span>",
	b3: [[[[
		"Tb",
		"b2",
		"b1"
	]]], ";D l%;<p> </p><!><!>"],
	b: [$setup$1, ";b%;<!><!><!>"]
});
var show_await_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	_await($scope0_id, "a", input.promise, (x) => {
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "a", x, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
		_try($scope1_id, "b", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_html(`<span>${_text_mark($scope2_id, "a", $global$1.brand, 1, 4, 0)}</span>`);
			_fill_global_subscribe("b0", $scope2_id);
			_scope($scope2_id, {});
		}, void 0, () => {
			_scope_reason();
			_scope_id();
			_html("<em>caught</em>");
		}, 0, "b1", "b2");
		_scope($scope1_id, {});
	}, 1, 0, 1, 0, $scope0_reason, 0);
});

// template.marko
const $setup = [
	[],
	["a0"],
	["b>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => ` b/${_w0}&b`)("b%c")};${((_w0) => `<button class=swap>swap</button>${_w0}<!>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let p = input.promise;
	_html(`<button class=swap>swap</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(2);
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	show_await_default({ promise: p });
	_patch_child_end();
	_script($scope0_id, "a0");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a1", p);
	_scope($scope0_id, { b: _existing_scope($childScope) });
}, 1);
