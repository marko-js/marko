// tags/child.marko
const $template$1 = "<!><!><!><!>";
const $walks$1 = "b%b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/child.marko_1*content": "__tests__/tags/child.marko_1*content !__tests__/tags/child.marko_1; D%c%;<button class=x><!> <!></button>",
	"__tests__/tags/child.marko": "__tests__/tags/child.marko;b%b%;<!><!><!><!>",
	"__tests__/tags/child.marko_2*shell": "__tests__/tags/child.marko_2*shell,<body><p>document</p></body>"
});
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_start = _client_guard($scope0_reason, 2), $cg__input_label = _client_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_start__closures = new Set();
	const $input_label__closures = new Set();
	const Thing = { content: _content("__tests__/tags/child.marko_1*content", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		let x = input.start;
		_html(`<button class=x>${_text_mark($scope1_id, "#text/1", x)} ${_text_mark($scope1_id, "#text/2", input.label, _write_guard($scope0_reason, 3) * 2, $scope0_reason, 3)}</button>${_el_mark($scope1_id, "#button/0")}`);
		_script($scope1_id, "__tests__/tags/child.marko_1");
		$cg__input_start && _patch_render($scope1_id, "__tests__/tags/child.marko_1_input_start#0:4/subscribe");
		$cg__input_label && _patch_render($scope1_id, "__tests__/tags/child.marko_1_input_label#0:5/subscribe");
		_filled_guard($scope0_reason, 2) && _patch_let($scope1_id, "__tests__/tags/child.marko_1_x#3/fill", x);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_label__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_start__closures, _scope($scope1_id, {
			x,
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id)
		}, "__tests__/tags/child.marko", "1:2", { x: "2:8" }), $cg__input_start && "__tests__/tags/child.marko_1_input_start#0:4/subscribe"), $cg__input_label && "__tests__/tags/child.marko_1_input_label#0:5/subscribe");
	}, $scope0_id, 0) };
	_dynamic_tag($scope0_id, "#text/0", Thing, {}, 2, 0, 0, 0, 0, 0);
	_if(() => {
		if (input.doc) {
			const $scope2_id = _scope_id();
			_html("<body><p>document</p>"), _trailers("</body>");
			_write_if($scope0_reason, 4) && _scope($scope2_id, {}, "__tests__/tags/child.marko", "7:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 4), 1, 0, 0, ["__tests__/tags/child.marko_2*shell"], $scope0_reason, 4);
	_scope($scope0_id, {
		"ClosureScopes:input_start/8": _write_if($scope0_reason, 2) && $input_start__closures,
		"ClosureScopes:input_label/9": _write_if($scope0_reason, 3) && $input_label__closures
	}, "__tests__/tags/child.marko", 0);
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
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($walks$1)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_label__OR__input_start = _updates_from($scope0_reason, 0), $ui__input_show = _unfilled_if($scope0_reason, 2), $wi__input_show = _write_if($scope0_reason, 2), $fg__input_label = _filled_guard($scope0_reason, 1), $fg__input_start = _filled_guard($scope0_reason, 3), $cg__input_show = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_html(`<h1>${_text_mark($scope0_id, "#text/0", input.label, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</h1>`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason($uf__input_label__OR__input_start << 1 | $uf__input_label__OR__input_start << 3 | _updates_from($scope0_reason, 3) << 5 | _updates_from($scope0_reason, 1) << 7);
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
