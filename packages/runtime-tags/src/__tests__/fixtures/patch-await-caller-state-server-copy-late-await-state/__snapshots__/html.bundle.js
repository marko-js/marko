// tags/show-await.marko
const $template = "<!><!><!>";
const $setup$1 = [[["Pa", "b4"]]];
_shells({
	b3: "b3;D ;<b> </b>",
	b4: [[[[
		"Pd",
		"b3",
		"1"
	]], ["b0"]], ";D l D l%;<p> </p><button class=q> </button><!><!>"],
	b: [$setup$1, ";b%;<!><!><!>"]
});
var show_await_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_await($scope0_id, "a", input.promise, (x) => {
		const $scope1_id = _scope_id();
		let n = 0;
		let q = Promise.resolve("k");
		_html(`<p>${_text_mark($scope1_id, "a", x, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p><button class=q>${_text_mark($scope1_id, "c", n)}</button>${_el_mark($scope1_id, "b")}`);
		_await($scope1_id, "d", q, (y) => {
			const $scope2_id = _scope_id();
			_html(`<b>${_text_mark($scope2_id, "a", y)}</b>`);
			_scope($scope2_id, {});
		}, 1, 1, 1, 0, 0, 0, 1);
		_script($scope1_id, "b0");
		_patch_let($scope1_id, "b1", n);
		_patch_let($scope1_id, "b2", q);
		_scope($scope1_id, { g: n });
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
