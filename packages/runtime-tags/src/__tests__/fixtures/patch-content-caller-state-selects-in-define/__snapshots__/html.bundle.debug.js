// tags/text-area.marko
const $Actions_content__walks = "b%c";
const $Actions_content__template = "<!><!><!>";
const $template$1 = /*@__PURE__*/ ((_w0) => `<div>${_w0}</div>`)($Actions_content__template);
const $walks$1 = /*@__PURE__*/ ((_w0) => `D/${_w0}&l`)($Actions_content__walks);
const $setup$1 = [["#childScope/0>"]];
_shells({
	"__tests__/tags/text-area.marko": `__tests__/tags/text-area.marko #childScope/0>;${((_w0) => `D/${_w0}&l`)($Actions_content__walks)};${((_w0) => `<div>${_w0}</div>`)($Actions_content__template)}`,
	"__tests__/tags/text-area.marko/shell#4": "__tests__/tags/text-area.marko/shell#4;D l%;<span> </span><!><!>"
});
var text_area_default = _template("__tests__/tags/text-area.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_error = _client_guard($scope0_reason, 1), $wg__input_error = _write_guard($scope0_reason, 1), $wg__input_actions = _write_guard($scope0_reason, 2), $cg__input_actions = _client_guard($scope0_reason, 2), $wi__input_error__OR__input_actions = _write_if($scope0_reason, 0), $wi__input_error = _write_if($scope0_reason, 1), $ui__input_error = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_error__closures = new Set();
	const $input_actions__closures = new Set();
	const Actions = { content: _content("__tests__/tags/text-area.marko/content#0", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_if(() => {
			if (input.error) {
				const $scope2_id = _scope_id();
				_html(`<span>${_text_mark($scope2_id, "#text/0", input.error, $wg__input_error, $scope0_reason, 1)}</span>`);
				_dynamic_tag($scope2_id, "#text/1", input.actions, {}, 2, 0, 0, $wg__input_actions, $scope0_reason, 2);
				$cg__input_error && _patch_render($scope2_id, "__tests__/tags/text-area.marko/subscribe/input_error#2");
				$cg__input_actions && _patch_render($scope2_id, "__tests__/tags/text-area.marko/subscribe/input_actions#3");
				_subscribe(_unfilled_if($scope0_reason, 2) && $input_actions__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_error__closures, _scope($scope2_id, {
					_: $wi__input_error__OR__input_actions && _scope_with_id($scope1_id),
					"ClosureSignalIndex:input_error/5": $wi__input_error && 1
				}, "__tests__/tags/text-area.marko", "2:4"), $cg__input_error && "__tests__/tags/text-area.marko/subscribe/input_error#2", $wg__input_error || $wg__input_actions), $cg__input_actions && "__tests__/tags/text-area.marko/subscribe/input_actions#3", $wg__input_error || $wg__input_actions);
				$wg__input_error || $wg__input_actions || _resume_branch($scope2_id);
				return 0;
			}
		}, $scope1_id, "#text/0", 1, $wg__input_error, 1, 0, 0, ["__tests__/tags/text-area.marko/shell#4"], $scope0_reason, 1);
		$cg__input_error && _patch_render($scope1_id, "__tests__/tags/text-area.marko/subscribe/input_error#1");
		$wi__input_error__OR__input_actions && _subscribe(_unfilled_if($scope0_reason, 1) && $input_error__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/text-area.marko", "1:2"), $cg__input_error && "__tests__/tags/text-area.marko/subscribe/input_error#1", $wg__input_error);
		$wg__input_error || $wi__input_error__OR__input_actions && _resume_branch($scope1_id);
	}, $scope0_id) };
	_html("<div>");
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 1);
	Actions.content({});
	_patch_child_end();
	_html("</div>");
	_scope($scope0_id, {
		input_actions: $wi__input_error && ($ui__input_error || _unfilled_if($scope0_reason, 2)) && input.actions,
		"ClosureScopes:input_error/5": $wi__input_error && $input_error__closures,
		"ClosureScopes:input_actions/6": _write_if($scope0_reason, 2) && $input_actions__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/tags/text-area.marko", 0, { input_actions: ["input.actions"] }) || _filled_guard($scope0_reason, 2) && $ui__input_error && _patch_write($scope0_id, "PatchMarkedWrite:input_actions", input.actions, !_server_guard($scope0_reason, 2)) && $cg__input_error && _patch_subscribers($scope0_id, "__tests__/tags/text-area.marko/subscribers/input_actions#5", "input_actions");
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<button>toggle</button><p> </p>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}& bD l`)($walks$1);
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `/${_w0}& bD l`)($walks$1)};${((_w0) => `${_w0}<button>toggle</button><p> </p>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let error = "bad";
	_set_scope_reason(10);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	text_area_default({
		error,
		actions: attrTag({ content: _content_resume("__tests__/template.marko/content#1", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_html("<button>send</button>");
		}, $scope0_id) })
	});
	_patch_child_end();
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/1")}<p>${_text_mark($scope0_id, "#text/2", input.title, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/error#2", error);
	_scope($scope0_id, {
		error,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { error: "1:6" });
}, 1);
