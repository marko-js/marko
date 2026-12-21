// tags/holder.marko
const $template$1 = "<button class=call>call</button>";
const $walks$1 = "0& b";
const $setup$1 = [[]];
_shells({ "__tests__/tags/holder.marko": "__tests__/tags/holder.marko !;0& ;<button class=call>call</button>" });
var holder_default = _template("__tests__/tags/holder.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_title = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const Make = { content: _content("__tests__/tags/holder.marko/content#3", ({ title }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_filled_guard($scope1_reason, 0) && _patch_write($scope1_id, "PatchMarkedWrite:title", title, !_server_guard($scope1_reason, 0));
		const $return = _bind_resume(() => {
			document.getElementById("out").textContent = "v:" + title;
		}, "__tests__/tags/holder.marko/fn/$_return#0", $scope1_id);
		_scope($scope1_id, { title }, "__tests__/tags/holder.marko", "1:2", { title: "1:16" });
		return $return;
	}, $scope0_id) };
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0, $ui__input_title && 1);
	let fn = Make.content({ title: input.title });
	$ui__input_title && _var($scope0_id, "#scopeOffset/1", $childScope, "__tests__/tags/holder.marko/var/fn#1");
	_patch_child_end();
	let held = fn;
	_html(`<button class=call>call</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/tags/holder.marko/effect/held#2");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/tags/holder.marko/fill/held#4", held);
	_scope($scope0_id, {
		held,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/tags/holder.marko", 0, { held: "5:6" });
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<output id=out></output>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&`)($walks$1);
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `b/${_w0}&`)($walks$1)};${((_w0) => `<output id=out></output>${_w0}`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<output id=out></output>");
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	holder_default({ title: input.title });
	_patch_child_end();
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
