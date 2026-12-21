// tags/make.marko
const $template$2 = "";
const $walks$2 = "";
const $setup$2 = [[]];
_shells({ "__tests__/tags/make.marko": "^__tests__/tags/make.marko," });
var make_default = _template("__tests__/tags/make.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !_server_guard($scope0_reason, 0));
	const go = _bind_resume(() => {
		document.getElementById("out").textContent = "v:" + input.title;
	}, "__tests__/tags/make.marko/fn/$go#0", $scope0_id);
	const api = { nested: { go } };
	const $return = { inner: api.nested };
	_scope($scope0_id, { input_title: input.title }, "__tests__/tags/make.marko", 0, { input_title: ["input.title"] });
	return $return;
});

// tags/reader.marko
const $template$1 = "<button class=call>call</button><pre></pre>";
const $walks$1 = " b b";
const $setup$1 = [[]];
_shells({ "__tests__/tags/reader.marko": "__tests__/tags/reader.marko; b ;<button class=call>call</button><pre></pre>" });
var reader_default = _template("__tests__/tags/reader.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_fn = _filled_guard($scope0_reason, 1), $fg__input_label = _filled_guard($scope0_reason, 2), $cg__input_fn = _client_guard($scope0_reason, 1), $cg__input_label = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_html(`<button class=call>call</button>${_el_mark($scope0_id, "#button/0")}<pre></pre>${_el_mark($scope0_id, "#pre/1")}`);
	_script($scope0_id, "__tests__/tags/reader.marko/effect/input_fn+input_label#0", 1, ($fg__input_fn || $fg__input_label) && ($cg__input_fn || $cg__input_label ? 2 : 1), (($fg__input_fn ? " input_fn" : "") + ($fg__input_label ? " input_label" : "")).slice(1), (!$cg__input_fn || !$cg__input_label) && "__tests__/tags/reader.marko/setup/input_fn+input_label#1", $scope0_reason, 0);
	_scope($scope0_id, {
		input_fn: input.fn,
		input_label: input.label
	}, "__tests__/tags/reader.marko", 0, {
		input_fn: ["input.fn"],
		input_label: ["input.label"]
	}) || ($fg__input_fn && _patch_write($scope0_id, "PatchMarkedWrite:input_fn", input.fn, !_server_guard($scope0_reason, 1)), $fg__input_label && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 2)));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `<output id=out></output>${_w0}${_w1}`)("", $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `0${_w0}&b/${_w1}&`)("", $walks$1);
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$2],
	["#childScope/2>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0, _w1) => `0${_w0}&b/${_w1}&`)("", $walks$1)};${((_w0, _w1) => `<output id=out></output>${_w0}${_w1}`)("", $template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_title = _unfilled_if($scope0_reason, 0), $uf__input_title = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html("<output id=out></output>");
	_set_scope_reason($uf__input_title << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0, $ui__input_title && 1);
	let r = make_default({ title: input.title });
	$ui__input_title && _var($scope0_id, "#scopeOffset/1", $childScope, "__tests__/template.marko/var/r#0");
	_patch_child_end();
	_set_scope_reason($uf__input_title << 1 | $uf__input_title << 3 | $uf__input_title << 5);
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/2", 1);
	reader_default({
		fn: r.inner.go,
		label: input.title
	});
	_patch_child_end();
	_scope($scope0_id, {
		"#childScope/0": _existing_scope($childScope),
		"#childScope/2": _existing_scope($childScope2)
	}, "__tests__/template.marko", 0);
}, 1);
