// tags/one.marko
const $template$3 = "<i>one <!></i>";
const $walks$3 = "Db%l";
const $setup$3 = [[]];
_shells({ "__tests__/tags/one.marko": "__tests__/tags/one.marko;Db%;<i>one <!></i>" });
var one_default = _template("__tests__/tags/one.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<i>one ${_text_mark($scope0_id, "#text/0", input.id, _write_guard($scope0_reason, 0) * 2, $scope0_reason, 0)}</i>`);
	_scope($scope0_id, {}, "__tests__/tags/one.marko", 0);
});

// tags/two.marko
const $template$2 = "<b>two <!></b>";
const $walks$2 = "Db%l";
const $setup$2 = [[]];
_shells({ "__tests__/tags/two.marko": "__tests__/tags/two.marko;Db%;<b>two <!></b>" });
var two_default = _template("__tests__/tags/two.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<b>two ${_text_mark($scope0_id, "#text/0", input.id, _write_guard($scope0_reason, 0) * 2, $scope0_reason, 0)}</b>`);
	_scope($scope0_id, {}, "__tests__/tags/two.marko", 0);
});

// tags/wrap.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/wrap.marko": "__tests__/tags/wrap.marko;b%;<!><!><!>",
	"__tests__/tags/wrap.marko/shell#0": "__tests__/tags/wrap.marko/shell#0;D%;<section><!></section>"
});
var wrap_default = _template("__tests__/tags/wrap.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 1), $fg__input_content = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_html("<section>");
			_dynamic_tag($scope1_id, "#text/0", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 2), $scope0_reason, 2);
			_html("</section>");
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/tags/wrap.marko/setup/input_content#1");
			_write_if($scope0_reason, 0) && _scope($scope1_id, { _: _write_if($scope0_reason, 2) && _scope_with_id($scope0_id) }, "__tests__/tags/wrap.marko", "1:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/tags/wrap.marko/shell#0"], $scope0_reason, 1);
	$fg__input_content && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "__tests__/tags/wrap.marko/setup/input_content#1", "input_content");
	_scope($scope0_id, { input_content: _write_if($scope0_reason, 1) && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.content }, "__tests__/tags/wrap.marko", 0, { input_content: ["input.content"] }) || $fg__input_content && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 2));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({
	"__tests__/template.marko/shell#9": "",
	"__tests__/template.marko/content#0": [[[[
		"PatchTryBody:#text/1",
		"__tests__/template.marko/shell#9",
		"",
		"__tests__/template.marko/content#3"
	]]]],
	"__tests__/template.marko": [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_id = _write_if($scope0_reason, 4), $wg__input_id = _write_guard($scope0_reason, 4), $cg__input_id = _client_guard($scope0_reason, 4), $cg__input_show = _client_guard($scope0_reason, 2), $cg__input_which = _client_guard($scope0_reason, 3), $wg__input_which__OR__input_id = _write_guard($scope0_reason, 1), $uf__input_show = _updates_from($scope0_reason, 2), $wi__input_show__OR__input_id = _write_if($scope0_reason, 0), $ui__input_show__OR__input_id = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_id__closures = new Set();
	const $input_which__closures = new Set();
	_set_scope_reason($uf__input_show << 1 | $uf__input_show << 3);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 1);
	wrap_default({
		show: input.show,
		content: _content_resume("__tests__/template.marko/content#0", () => {
			const $scope1_reason = _scope_reason();
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "#text/0", _client_renders($scope0_reason, 1) ? 0 : input.which ? one_default : two_default, { id: input.id }, 5, 0, 0, $wg__input_which__OR__input_id, $scope0_reason, 1);
			_try($scope1_id, "#text/1", () => {
				const $scope3_reason = _scope_reason();
				const $scope3_id = _scope_id();
				_html(`<p>${_text_mark($scope3_id, "#text/0", input.id, $wg__input_id, $scope0_reason, 4)}</p>`);
				$cg__input_id && _patch_render($scope3_id, "__tests__/template.marko/subscribe/input_id#5");
				_subscribe(_unfilled_if($scope0_reason, 4) && $input_id__closures, _scope($scope3_id, {
					_: $wi__input_show__OR__input_id && _scope_with_id($scope1_id),
					"ClosureSignalIndex:input_id/7": $wi__input_id && 2
				}, "__tests__/template.marko", "5:4"), $cg__input_id && "__tests__/template.marko/subscribe/input_id#5", $wg__input_id);
				$wg__input_id || _resume_branch($scope3_id);
			}, () => {
				const $scope2_reason = _scope_reason();
				const $scope2_id = _scope_id();
				_html(`loading ${_text_mark($scope2_id, "#text/0", input.id, $wg__input_id * 2)}`);
				$cg__input_id && _patch_render($scope2_id, "__tests__/template.marko/subscribe/input_id#4");
				_subscribe($wi__input_id && $input_id__closures, _scope($scope2_id, {
					_: _scope_with_id($scope1_id),
					"ClosureSignalIndex:input_id/7": $wi__input_id && 1
				}, "__tests__/template.marko", "7:6"), "__tests__/template.marko/subscribe/input_id#4", $wg__input_id);
			}, void 0, "__tests__/template.marko/content#3");
			_unfilled_if($scope0_reason, 3) && ($cg__input_which || $cg__input_show) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_which#1");
			_unfilled_if($scope0_reason, 4) && ($cg__input_id || $cg__input_show) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_id#2");
			_patch_render($scope1_id, "__tests__/template.marko/setup/input_which+input_id#8", ((_filled_guard($scope0_reason, 3) ? " ^input_which" : "") + (_filled_guard($scope0_reason, 4) ? " ^input_id" : "")).slice(1), $scope0_reason, 1);
			_subscribe(_unfilled_if($scope0_reason, 4) && $input_id__closures, _subscribe(_unfilled_if($scope0_reason, 3) && $input_which__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:2"), $cg__input_which && "__tests__/template.marko/subscribe/input_which#1", $wg__input_which__OR__input_id), $cg__input_id && "__tests__/template.marko/subscribe/input_id#2", $wg__input_which__OR__input_id);
			$wg__input_which__OR__input_id || _resume_branch($scope1_id);
		}, $scope0_id)
	});
	_patch_child_end();
	_scope($scope0_id, {
		input_which: $wi__input_show__OR__input_id && ($ui__input_show__OR__input_id || _unfilled_if($scope0_reason, 1)) && input.which,
		input_id: input.id,
		"ClosureScopes:input_id/7": $wi__input_id && $input_id__closures,
		"ClosureScopes:input_which/6": _write_if($scope0_reason, 3) && $input_which__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, {
		input_which: ["input.which"],
		input_id: ["input.id"]
	}) || (_filled_guard($scope0_reason, 3) && $ui__input_show__OR__input_id && _patch_write($scope0_id, "PatchMarkedWrite:input_which", input.which, !_server_guard($scope0_reason, 3)) && $cg__input_show && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_which#6", "input_which"), _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "PatchMarkedWrite:input_id", input.id, !_server_guard($scope0_reason, 4)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_id#7", "input_id"));
}, 1);
