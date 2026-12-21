// tags/make.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({
	b: "b;b%;<!><!><!>",
	b2: "b2 !b1; ;<button class=call>call</button>"
});
var make_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $sg__input_title = _server_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xd", input.title, !$sg__input_title);
	const go = _bind_resume(() => {
		document.getElementById("out").textContent = "v:" + input.title;
	}, "b0", $scope0_id);
	const get = () => go;
	_for_of([get()], (f) => {
		const $scope1_id = _scope_id();
		_filled_guard($scope0_reason, 0) && _patch_write($scope1_id, "xc", f, !$sg__input_title);
		_html(`<button class=call>call</button>${_el_mark($scope1_id, "a")}`);
		_script($scope1_id, "b1");
		_scope($scope1_id, { c: f });
	}, 0, $scope0_id, "a", 1, 1, 1, 0, 0, "b2", $scope0_reason, 0);
	_scope($scope0_id, { d: input.title });
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<output id=out></output>${_w0}<!>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<output id=out></output>");
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	make_default({ title: input.title });
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
