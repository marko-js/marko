// tags/child.marko
const $Row_content__walks = " D%c%c%l";
const $Row_content__template = "<button class=x><!> <!> <!></button>";
const $template$1 = /*@__PURE__*/ ((_w0) => `${_w0}<!><!>`)($Row_content__template);
const $walks$1 = /*@__PURE__*/ ((_w0) => `/${_w0}&%c`)($Row_content__walks);
const $setup$1 = [["#childScope/0>__tests__/tags/child.marko_1_n#0:7/subscribe"], ["#childScope/0>__tests__/tags/child.marko_1"]];
_shells({
	"__tests__/tags/child.marko": `__tests__/tags/child.marko #childScope/0>__tests__/tags/child.marko_1_n#0:7/subscribe!#childScope/0>__tests__/tags/child.marko_1;${((_w0) => `/${_w0}&%c`)($Row_content__walks)};${((_w0) => `${_w0}<!><!>`)($Row_content__template)}`,
	"__tests__/tags/child.marko_2*shell": "__tests__/tags/child.marko_2*shell,<body><p>document</p></body>"
});
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 1), $wg__input_doc = _write_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const $n__closures = new Set();
	let n = input.start;
	const Row = { content: _content("__tests__/tags/child.marko_1*content", ({ v }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<button class=x>${_text_mark($scope1_id, "#text/1", v, _write_guard($scope1_reason, 0), $scope1_reason, 0)} ${_text_mark($scope1_id, "#text/2", n, 2)} ${_text_mark($scope1_id, "#text/3", input.label, _write_guard($scope0_reason, 1) * 2, $scope0_reason, 1)}</button>${_el_mark($scope1_id, "#button/0")}`);
		_script($scope1_id, "__tests__/tags/child.marko_1");
		$cg__input_label && _patch_render($scope1_id, "__tests__/tags/child.marko_1_input_label#0:5/subscribe");
		_subscribe($n__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/child.marko", "2:2"), $cg__input_label && "__tests__/tags/child.marko_1_input_label#0:5/subscribe"), "__tests__/tags/child.marko_1_n#0:7/subscribe");
	}, $scope0_id) };
	_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	Row.content({ v: input.label });
	_patch_child_end();
	_if(() => {
		if (input.doc) {
			const $scope2_id = _scope_id();
			_html("<body><p>document</p>"), _trailers("</body>");
			_write_if($scope0_reason, 2) && _scope($scope2_id, {}, "__tests__/tags/child.marko", "6:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, $wg__input_doc, 1, 0, 0, ["__tests__/tags/child.marko_2*shell"], $scope0_reason, 2);
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/tags/child.marko_0_n#7/fill", n);
	_scope($scope0_id, {
		n,
		"ClosureScopes:input_label/8": _write_if($scope0_reason, 1) && $input_label__closures,
		"ClosureScopes:n/9": $n__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/tags/child.marko", 0, { n: "1:6" });
	$wg__input_doc || _resume_branch($scope0_id);
}, 1);

// template.marko
const $template = "<h1> </h1><!><!>";
const $walks = "D l%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;D l%;<h1> </h1><!><!>",
	"__tests__/template.marko_1*shell": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&b`)($walks$1)};${/*@__PURE__*/ ((_w0) => `${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 2), $wi__input_show = _write_if($scope0_reason, 2), $fg__input_label = _filled_guard($scope0_reason, 1), $fg__input_start = _filled_guard($scope0_reason, 3), $cg__input_show = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_html(`<h1>${_text_mark($scope0_id, "#text/0", input.label, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</h1>`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 3) << 1 | _updates_from($scope0_reason, 1) << 3);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			child_default({
				label: input.label,
				start: input.start
			});
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko_1_input_label#0:4/setup");
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "__tests__/template.marko_1_input_start#0:6/setup");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "2:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 2);
	$fg__input_label && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko_1_input_label#0:4/setup", "input_label");
	$fg__input_start && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko_1_input_start#0:6/setup", "input_start");
	_scope($scope0_id, {
		input_label: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.label,
		input_start: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.start
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		input_start: ["input.start"]
	}) || ($fg__input_label && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 1)), $fg__input_start && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_start", input.start, !_server_guard($scope0_reason, 3)));
}, 1);
