// tags/make.marko
const $template = "<button class=call>call</button>";
const $setup$1 = [[], ["b2"]];
_shells({ b: "b !b2; ;<button class=call>call</button>" });
var make_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $sg__input_title = _server_guard($scope0_reason, 0), $fg__input_title = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	$fg__input_title && _patch_write($scope0_id, "xd", input.title, !$sg__input_title);
	const go = _bind_resume(() => {
		document.getElementById("out").textContent = "v:" + input.title;
	}, "b0", $scope0_id);
	$fg__input_title && _patch_write($scope0_id, "xe", go, !$sg__input_title);
	let held = _bind_resume(() => go, "b1", $scope0_id)();
	_html(`<button class=call>call</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b2");
	$fg__input_title && _patch_let($scope0_id, "b3", held);
	_scope($scope0_id, {
		d: input.title,
		e: go,
		g: held
	});
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `b/${_w0}&`)(" b")};${((_w0) => `<output id=out></output>${_w0}`)($template)}`] });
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
