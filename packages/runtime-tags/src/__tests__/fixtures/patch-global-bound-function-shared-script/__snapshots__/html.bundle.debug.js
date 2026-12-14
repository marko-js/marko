// tags/kid.marko
const $template$1 = "";
const $walks$1 = "";
const $setup$1 = [[]];
_shells({ "__tests__/tags/kid.marko": "__tests__/tags/kid.marko," });
var kid_default = _template("__tests__/tags/kid.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_k = _filled_guard($scope0_reason, 0), $uf__input_k = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	$fg__input_k && _patch_write($scope0_id, "PatchMarkedWrite:input_k", input.k, !_server_guard($scope0_reason, 0));
	const read = _bind_resume(() => input.k + $global$1.theme, "__tests__/tags/kid.marko_0/read", $scope0_id);
	_fill_global_subscribe("__tests__/tags/kid.marko_0_input_k#2_$global_theme#5", $scope0_id, _client_guard($scope0_reason, 0));
	_script($scope0_id, "__tests__/tags/kid.marko_0_input_k#2_$global_theme#5/script", 0, $fg__input_k);
	_script($scope0_id, "__tests__/tags/kid.marko_0_read#4", 0, _filled_guard((2 | $uf__input_k) << 1, 0));
	_scope($scope0_id, {
		input_k: input.k,
		read
	}, "__tests__/tags/kid.marko", 0, {
		input_k: ["input.k"],
		read: "1:8"
	}) || _filled_guard((2 | $uf__input_k) << 1, 0) && _patch_write($scope0_id, "PatchMarkedWrite:read", read, !_server_guard((2 | $uf__input_k) << 1, 0));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button> </button>${_w0}<!><!>`)("");
const $walks = /*@__PURE__*/ ((_w0) => ` D /${_w0}&l%c`)("");
const $setup = [
	[],
	["__tests__/template.marko_0"],
	["#childScope/2>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => ` D /${_w0}&l%c`)("")};${((_w0) => `<button> </button>${_w0}<!><!>`)("")}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<button>${_text_mark($scope0_id, "#text/1", n)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/2", 0);
	kid_default({ k: input.k });
	_patch_child_end();
	_if(() => {
		if (n > 1) {
			const $scope1_id = _scope_id();
			_set_scope_reason(2);
			const $childScope2 = _peek_scope_id($scope1_id, "#childScope/0", 1);
			kid_default({ k: n });
			_patch_child_end();
			_scope($scope1_id, { "#childScope/0": _existing_scope($childScope2) }, "__tests__/template.marko", "4:2");
			return 0;
		}
	}, $scope0_id, "#text/3");
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_n#7/fill", n);
	_scope($scope0_id, {
		n,
		"#childScope/2": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { n: "1:6" });
}, 1);
