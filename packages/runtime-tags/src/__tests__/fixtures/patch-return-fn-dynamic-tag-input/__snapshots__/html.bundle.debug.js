// tags/make.marko
const $template$2 = "";
const $walks$2 = "";
const $setup$2 = [[]];
_shells({ "__tests__/tags/make.marko": "^__tests__/tags/make.marko," });
var make_default = _template("__tests__/tags/make.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !_server_guard($scope0_reason, 0));
	const $return = _bind_resume(() => {
		document.getElementById("out").textContent = "v:" + input.title;
	}, "__tests__/tags/make.marko/fn/$_return#0", $scope0_id);
	_scope($scope0_id, { input_title: input.title }, "__tests__/tags/make.marko", 0, { input_title: ["input.title"] });
	return $return;
});

// tags/host.marko
const $template$1 = "<!><!><button class=call>call</button><pre></pre>";
const $walks$1 = "b1b b b";
const $setup$1 = [[]];
_shells({ "__tests__/tags/host.marko": "__tests__/tags/host.marko;b1b b ;<!><!><button class=call>call</button><pre></pre>" });
var host_default = _template("__tests__/tags/host.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_tag__OR__input_title = _unfilled_if($scope0_reason, 0), $fg__input_tag = _filled_guard($scope0_reason, 1), $fg__input_title = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $inputtag_scope = _peek_scope_id();
	let fn = _dynamic_tag($scope0_id, "#text/0", input.tag, { title: input.title }, 1, 0, 0, 1, $scope0_reason, 0, 0, 1, void 0, "__tests__/tags/host.marko/var/fn#0");
	_var($scope0_id, "#scopeOffset/1", $inputtag_scope, "__tests__/tags/host.marko/var/fn#0");
	_html(`<button class=call>call</button>${_el_mark($scope0_id, "#button/2")}<pre></pre>${_el_mark($scope0_id, "#pre/3")}`);
	_script($scope0_id, "__tests__/tags/host.marko/effect/fn#1");
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "__tests__/tags/host.marko/setup/input_tag+input_title#2", (($fg__input_tag ? " input_tag" : "") + ($fg__input_title ? " input_title" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_tag: _write_if($scope0_reason, 2) && $ui__input_tag__OR__input_title && input.tag,
		input_title: _write_if($scope0_reason, 1) && $ui__input_tag__OR__input_title && input.title,
		fn
	}, "__tests__/tags/host.marko", 0, {
		input_tag: ["input.tag"],
		input_title: ["input.title"],
		fn: "1:15"
	}) || ($fg__input_tag && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_tag", input.tag, !_server_guard($scope0_reason, 1)), $fg__input_title && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !_server_guard($scope0_reason, 2)));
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
	const $scope0_reason = _scope_reason(), $uf__input_title = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html("<output id=out></output>");
	_set_scope_reason($uf__input_title << 1 | $uf__input_title << 5);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	host_default({
		tag: make_default,
		title: input.title
	});
	_patch_child_end();
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
