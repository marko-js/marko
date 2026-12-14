// tags/make.marko
const $template$1 = "<button class=call>call</button>";
const $walks$1 = " b";
const $setup$1 = [[], ["__tests__/tags/make.marko_0"]];
_shells({ "__tests__/tags/make.marko": "__tests__/tags/make.marko !__tests__/tags/make.marko_0; ;<button class=call>call</button>" });
var make_default = _template("__tests__/tags/make.marko", (input) => {
	const $scope0_reason = _scope_reason(), $sg__input_title = _server_guard($scope0_reason, 0), $fg__input_title = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	$fg__input_title && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !$sg__input_title);
	const go = _bind_resume(() => {
		document.getElementById("out").textContent = "v:" + input.title;
	}, "__tests__/tags/make.marko_0/go", $scope0_id);
	$fg__input_title && _patch_write($scope0_id, "PatchMarkedWrite:go", go, !$sg__input_title);
	const get = _bind_resume(() => go, "__tests__/tags/make.marko_0/get", $scope0_id);
	let held = get();
	_html(`<button class=call>call</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/make.marko_0");
	$fg__input_title && _patch_let($scope0_id, "__tests__/tags/make.marko_0_held#6/fill", held);
	_scope($scope0_id, {
		input_title: input.title,
		go,
		held
	}, "__tests__/tags/make.marko", 0, {
		input_title: ["input.title"],
		go: "1:8",
		held: "3:6"
	});
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<output id=out></output>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&`)(" b");
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `b/${_w0}&`)(" b")};${((_w0) => `<output id=out></output>${_w0}`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<output id=out></output>");
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	make_default({ title: input.title });
	_patch_child_end();
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
