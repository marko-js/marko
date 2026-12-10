// tags/wrap.marko
const $template$2 = "<div class=wrap><!></div>";
const $walks$2 = "D%l";
const $setup$2 = [[]];
_shells({ "__tests__/tags/wrap.marko": "__tests__/tags/wrap.marko;D%;<div class=wrap><!></div>" });
var wrap_default = _template("__tests__/tags/wrap.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div class=wrap>");
	_dynamic_tag($scope0_id, "#text/0", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</div>");
	_scope($scope0_id, {}, "__tests__/tags/wrap.marko", 0);
});

// tags/child.marko
const $template$1 = /*@__PURE__*/ ((_w0, _w1) => `${_w0}${_w1}<!><!>`)($template$2, $template$2);
const $walks$1 = /*@__PURE__*/ ((_w0, _w1) => `/${_w0}&/${_w1}&%c`)("D%l", "D%l");
const $setup$1 = [
	[],
	[],
	["#childScope/0>", $setup$2],
	["#childScope/1>", $setup$2]
];
_shells({
	"__tests__/tags/child.marko_2*content": "__tests__/tags/child.marko_2*content;D ;<p class=w> </p>",
	"__tests__/tags/child.marko_1*content": "__tests__/tags/child.marko_1*content __tests__/tags/child.marko_1_k#0:8/subscribe!__tests__/tags/child.marko_1; D%c%;<button class=x><!> <!></button>",
	"__tests__/tags/child.marko": [$setup$1, `;${((_w0, _w1) => `/${_w0}&/${_w1}&%c`)("D%l", "D%l")};${((_w0, _w1) => `${_w0}${_w1}<!><!>`)($template$2, $template$2)}`],
	"__tests__/tags/child.marko_3*shell": "__tests__/tags/child.marko_3*shell,<body><p>document</p></body>"
});
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 1), $wg__input_label = _write_guard($scope0_reason, 1), $wi__input_label = _write_if($scope0_reason, 1), $wg__input_doc = _write_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const $k__closures = new Set();
	let k = input.start;
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	wrap_default({ content: _content("__tests__/tags/child.marko_1*content", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html(`<button class=x>${_text_mark($scope1_id, "#text/1", k)} ${_text_mark($scope1_id, "#text/2", input.label, $wg__input_label * 2, $scope0_reason, 1)}</button>${_el_mark($scope1_id, "#button/0")}`);
		_script($scope1_id, "__tests__/tags/child.marko_1");
		$cg__input_label && _patch_render($scope1_id, "__tests__/tags/child.marko_1_input_label#0:6/subscribe");
		_subscribe($k__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/child.marko", "2:2"), $cg__input_label && "__tests__/tags/child.marko_1_input_label#0:6/subscribe"), "__tests__/tags/child.marko_1_k#0:8/subscribe");
	}, $scope0_id, 0) });
	_patch_child_end();
	_set_scope_reason(0);
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/1", 1);
	wrap_default({ content: _content("__tests__/tags/child.marko_2*content", () => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p class=w>${_text_mark($scope2_id, "#text/0", input.label, $wg__input_label, $scope0_reason, 1)}</p>`);
		$cg__input_label && _patch_render($scope2_id, "__tests__/tags/child.marko_2_input_label#0:6/subscribe");
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope2_id, {
			_: $wi__input_label && _scope_with_id($scope0_id),
			"ClosureSignalIndex:input_label/9": $wi__input_label && 1
		}, "__tests__/tags/child.marko", "3:2"), $cg__input_label && "__tests__/tags/child.marko_2_input_label#0:6/subscribe", $wg__input_label);
		$wg__input_label || _resume_branch($scope2_id);
	}, $scope0_id, 0) });
	_patch_child_end();
	_if(() => {
		if (input.doc) {
			const $scope3_id = _scope_id();
			_html("<body><p>document</p>"), _trailers("</body>");
			_write_if($scope0_reason, 2) && _scope($scope3_id, {}, "__tests__/tags/child.marko", "4:2");
			return 0;
		}
	}, $scope0_id, "#text/2", 1, $wg__input_doc, 1, 0, 0, ["__tests__/tags/child.marko_3*shell"], $scope0_reason, 2);
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/tags/child.marko_0_k#8/fill", k);
	_scope($scope0_id, {
		k,
		"ClosureScopes:input_label/9": $wi__input_label && _unfilled_if($scope0_reason, 1) && $input_label__closures,
		"ClosureScopes:k/10": $k__closures,
		"#childScope/0": _existing_scope($childScope),
		"#childScope/1": _existing_scope($childScope2)
	}, "__tests__/tags/child.marko", 0, { k: "1:6" });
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
