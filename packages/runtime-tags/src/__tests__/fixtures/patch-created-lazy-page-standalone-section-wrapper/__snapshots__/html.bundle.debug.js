// page-one.marko
const $template$3 = "<p class=one>one <!></p>";
const $walks$3 = "Db%l";
const $setup$3 = [[]];
_shells({ "__tests__/page-one.marko": "__tests__/page-one.marko;Db%;<p class=one>one <!></p>" });
var page_one_default = _template("__tests__/page-one.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<p class=one>one ${_text_mark($scope0_id, "#text/0", input.label, _write_guard($scope0_reason, 0) * 2, $scope0_reason, 0)}</p>`);
	_scope($scope0_id, {}, "__tests__/page-one.marko", 0);
});

// tags/maybe-standalone.marko
const $template$2 = "<!><!><!>";
const $walks$2 = "b%c";
const $setup$2 = [[]];
_shells({
	"__tests__/tags/maybe-standalone.marko": "__tests__/tags/maybe-standalone.marko;b%;<!><!><!>",
	"__tests__/tags/maybe-standalone.marko_1*shell": "__tests__/tags/maybe-standalone.marko_1*shell;D%;<section><!></section>",
	"__tests__/tags/maybe-standalone.marko_2*shell": "__tests__/tags/maybe-standalone.marko_2*shell;D%;<div class=embedded><!></div>"
});
var maybe_standalone_default = _template("__tests__/tags/maybe-standalone.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_content = _write_guard($scope0_reason, 2), $cg__input_content = _client_guard($scope0_reason, 2), $wi__input_content = _write_if($scope0_reason, 2), $wi__input_standalone__OR__input_content = _write_if($scope0_reason, 0), $ui__input_standalone = _unfilled_if($scope0_reason, 1), $fg__input_content = _filled_guard($scope0_reason, 2), $cg__input_standalone = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.standalone) {
			const $scope1_id = _scope_id();
			_html("<section>");
			_dynamic_tag($scope1_id, "#text/0", input.content, {}, 2, 0, 0, $wg__input_content, $scope0_reason, 2);
			_html("</section>");
			$cg__input_content && _patch_render($scope1_id, "__tests__/tags/maybe-standalone.marko_1_input_content#0:4/setup");
			$wi__input_standalone__OR__input_content && _scope($scope1_id, { _: $wi__input_content && _scope_with_id($scope0_id) }, "__tests__/tags/maybe-standalone.marko", "1:2");
			return 0;
		} else {
			const $scope2_id = _scope_id();
			_html("<div class=embedded>");
			_dynamic_tag($scope2_id, "#text/0", input.content, {}, 2, 0, 0, $wg__input_content, $scope0_reason, 2);
			_html("</div>");
			$cg__input_content && _patch_render($scope2_id, "__tests__/tags/maybe-standalone.marko_2_input_content#0:4/setup");
			$wi__input_standalone__OR__input_content && _scope($scope2_id, { _: $wi__input_content && _scope_with_id($scope0_id) }, "__tests__/tags/maybe-standalone.marko", "4:2");
			return 1;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/tags/maybe-standalone.marko_1*shell", "__tests__/tags/maybe-standalone.marko_2*shell"], $scope0_reason, 1);
	$fg__input_content && $cg__input_standalone && _patch_render($scope0_id, "__tests__/tags/maybe-standalone.marko_1_input_content#0:4/setup", "input_content");
	$fg__input_content && $cg__input_standalone && _patch_render($scope0_id, "__tests__/tags/maybe-standalone.marko_2_input_content#0:4/setup", "input_content");
	_scope($scope0_id, { input_content: _write_if($scope0_reason, 1) && ($ui__input_standalone || _unfilled_if($scope0_reason, 2)) && input.content }, "__tests__/tags/maybe-standalone.marko", 0, { input_content: ["input.content"] }) || $fg__input_content && $ui__input_standalone && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 2));
});

// page-two.marko
const $template$1 = /*@__PURE__*/ ((_w0) => `<!>${_w0}<p class=two> </p>`)($template$2);
const $walks$1 = /*@__PURE__*/ ((_w0) => `b/${_w0}&D l`)("b%c");
const $setup$1 = [
	[],
	[],
	["#childScope/0>", $setup$2]
];
_shells({
	"__tests__/page-two.marko_1*content": "__tests__/page-two.marko_1*content __tests__/page-two.marko_1_count#0:6/subscribe!__tests__/page-two.marko_1; D%c%;<button class=x><!> <!></button>",
	"__tests__/page-two.marko": [$setup$1, `;${((_w0) => `b/${_w0}&D l`)("b%c")};${((_w0) => `<!>${_w0}<p class=two> </p>`)($template$2)}`]
});
var page_two_default = _template("__tests__/page-two.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const $count__closures = new Set();
	let count = input.start;
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	maybe_standalone_default({ content: _content("__tests__/page-two.marko_1*content", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html(`<button class=x>${_text_mark($scope1_id, "#text/1", count)} ${_text_mark($scope1_id, "#text/2", input.label, _write_guard($scope0_reason, 1) * 2, $scope0_reason, 1)}</button>${_el_mark($scope1_id, "#button/0")}`);
		_script($scope1_id, "__tests__/page-two.marko_1");
		$cg__input_label && _patch_render($scope1_id, "__tests__/page-two.marko_1_input_label#0:5/subscribe");
		_subscribe($count__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/page-two.marko", "2:2"), $cg__input_label && "__tests__/page-two.marko_1_input_label#0:5/subscribe"), "__tests__/page-two.marko_1_count#0:6/subscribe");
	}, $scope0_id, 0) });
	_patch_child_end();
	_html(`<p class=two>${_text_mark($scope0_id, "#text/1", count + 1)}</p>`);
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/page-two.marko_0_count#6/fill", count);
	_scope($scope0_id, {
		count,
		"ClosureScopes:input_label/7": _write_if($scope0_reason, 1) && $input_label__closures,
		"ClosureScopes:count/8": $count__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/page-two.marko", 0, { count: "1:6" });
});

// template.marko
const $template = "<header><h1> </h1></header><!><!>";
const $walks = "E m%c";
const $PageOne_withLoadAssets = withLoadAssets(() => page_one_default, "__tests__/page-one.marko", flush, "ready:__tests__/page-one.marko");
const $PageTwo_withLoadAssets = withLoadAssets(() => page_two_default, "__tests__/page-two.marko", flush, "ready:__tests__/page-two.marko");
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;E m%;<header><h1> </h1></header><!><!>",
	"__tests__/template.marko_1*shell": [[
		[],
		[],
		["#childScope/1>", $setup$3]
	], `;${/*@__PURE__*/ ((_w0) => `b%b/${_w0}&b`)($walks$3)};${/*@__PURE__*/ ((_w0) => `<!><!>${_w0}<!>`)($template$3)}`],
	"__tests__/template.marko_2*shell": [[
		[],
		[],
		["#childScope/1>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b%b/${_w0}&b`)($walks$1)};${/*@__PURE__*/ ((_w0) => `<!><!>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_label = _updates_from($scope0_reason, 1), $cg__input_label = _client_guard($scope0_reason, 1), $ui__input_page = _unfilled_if($scope0_reason, 2), $wi__input_page = _write_if($scope0_reason, 2), $fg__input_label = _filled_guard($scope0_reason, 1), $cg__input_page = _client_guard($scope0_reason, 2), $fg__input_start = _filled_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	_html(`<header><h1>${_text_mark($scope0_id, "#text/0", input.label, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</h1></header>`);
	_if(() => {
		if (input.page <= 0) {
			const $scope1_id = _scope_id();
			_set_scope_reason($uf__input_label << 1);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/1", 0);
			$PageOne_withLoadAssets({ label: input.label });
			_patch_child_end();
			$cg__input_label && _patch_render($scope1_id, "__tests__/template.marko_1_input_label#0:4/setup");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
				"#childScope/1": _existing_scope($childScope)
			}, "__tests__/template.marko", "5:2");
			return 0;
		} else {
			const $scope2_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 3) << 1 | $uf__input_label << 3);
			const $childScope2 = _peek_scope_id($scope2_id, "#childScope/1", 0);
			$PageTwo_withLoadAssets({
				label: input.label,
				start: input.start
			});
			_patch_child_end();
			$cg__input_label && _patch_render($scope2_id, "__tests__/template.marko_2_input_label#0:4/setup");
			_client_guard($scope0_reason, 3) && _patch_render($scope2_id, "__tests__/template.marko_2_input_start#0:6/setup");
			_scope($scope2_id, {
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				"#childScope/1": _existing_scope($childScope2)
			}, "__tests__/template.marko", "8:2");
			return 1;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["__tests__/template.marko_1*shell", "__tests__/template.marko_2*shell"], $scope0_reason, 2);
	$fg__input_label && $cg__input_page && _patch_render($scope0_id, "__tests__/template.marko_1_input_label#0:4/setup", "input_label");
	$fg__input_label && $cg__input_page && _patch_render($scope0_id, "__tests__/template.marko_2_input_label#0:4/setup", "input_label");
	$fg__input_start && $cg__input_page && _patch_render($scope0_id, "__tests__/template.marko_2_input_start#0:6/setup", "input_start");
	_scope($scope0_id, {
		input_label: $wi__input_page && ($ui__input_page || _unfilled_if($scope0_reason, 1)) && input.label,
		input_start: $wi__input_page && ($ui__input_page || _unfilled_if($scope0_reason, 3)) && input.start
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		input_start: ["input.start"]
	}) || ($fg__input_label && $ui__input_page && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 1)), $fg__input_start && $ui__input_page && _patch_write($scope0_id, "PatchMarkedWrite:input_start", input.start, !_server_guard($scope0_reason, 3)));
}, 1);
