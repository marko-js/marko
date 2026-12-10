// tags/text-area.marko
const $template = "<div><textarea></textarea><!></div>";
const $walks = "D b%l";
const $setup$1 = [[]];
_shells({
	b: "b;D b%;<div><textarea></textarea><!></div>",
	b2: "b2;D%b%;<div><!><!></div>",
	b1: "b1;D ;<span> </span>"
});
var text_area_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_error = _client_guard($scope0_reason, 3), $wg__input_error = _write_guard($scope0_reason, 3), $wi__input_actions__OR__input_error = _write_if($scope0_reason, 0), $ui__input_actions__OR__input_error = _unfilled_if($scope0_reason, 0), $fg__input_onKeyDown = _filled_guard($scope0_reason, 1), $ui__input_error = _unfilled_if($scope0_reason, 3), $ui__input_actions = _unfilled_if($scope0_reason, 2), $cg__input_actions = _client_guard($scope0_reason, 2), $fg__input_actions = _filled_guard($scope0_reason, 2), $fg__input_error = _filled_guard($scope0_reason, 3), $wi__input_error = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_error__closures = /* @__PURE__ */ new Set();
	_html(`<div><textarea></textarea>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		if (input.actions || input.error) {
			const $scope1_id = _scope_id();
			_html("<div>");
			_if(() => {
				if (input.error) {
					const $scope2_id = _scope_id();
					_html(`<span>${_text_mark($scope2_id, "a", input.error, $wg__input_error, $scope0_reason, 3)}</span>`);
					_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope2_id, "b0", $cg__input_error);
					_subscribe(_unfilled_if($scope0_reason, 3) && $input_error__closures, _scope($scope2_id, { _: $wi__input_actions__OR__input_error && _scope_with_id($scope1_id) }), $cg__input_error && "b0", $wg__input_error);
					$wg__input_error || _resume_branch($scope2_id);
					return 0;
				}
			}, $scope1_id, "a", 1, $wg__input_error, 1, 0, 0, ["b1"], $scope0_reason, 3);
			_dynamic_tag($scope1_id, "b", input.actions, {}, 2, 0, 0, _write_guard($scope0_reason, 2), $scope0_reason, 2);
			_html("</div>");
			$cg__input_actions && _patch_render($scope1_id, "b3");
			$cg__input_error && _patch_render($scope1_id, "b4");
			$wi__input_actions__OR__input_error && _scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["b2"], $scope0_reason, 0);
	_html("</div>");
	_script($scope0_id, "b5", 1, $fg__input_onKeyDown);
	$fg__input_actions && $cg__input_error && _patch_render($scope0_id, "b3", "f");
	$fg__input_error && $cg__input_actions && _patch_render($scope0_id, "b4", "g");
	(!$cg__input_actions || !$cg__input_error) && _patch_render($scope0_id, "b7", (($fg__input_actions ? " f" : "") + ($fg__input_error ? " g" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		e: input.onKeyDown,
		f: $wi__input_error && ($ui__input_actions__OR__input_error || $ui__input_actions) && input.actions,
		g: _write_if($scope0_reason, 2) && ($ui__input_actions__OR__input_error || $ui__input_error) && input.error,
		j: $wi__input_error && $ui__input_actions__OR__input_error && $input_error__closures
	}) || ($fg__input_onKeyDown && _patch_write($scope0_id, "xe", input.onKeyDown, !_server_guard($scope0_reason, 1)), $fg__input_actions && $ui__input_error && _patch_write($scope0_id, "xf", input.actions, !_server_guard($scope0_reason, 2)), $fg__input_error && $ui__input_actions && _patch_write($scope0_id, "xg", input.error, !_server_guard($scope0_reason, 3)) && $cg__input_actions && _patch_subscribers($scope0_id, "b6", "g"));
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `/${_w0}&D l`)($walks)};${((_w0) => `${_w0}<p> </p>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_title = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $actions_content__subscribers = /* @__PURE__ */ new Set();
	let error = input.error;
	_set_scope_reason(130);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	text_area_default({
		error,
		onKeyDown: _resume_scoped(function() {
			(($send) => $send())(_el_read_error).click();
		}, "a0", $scope0_id),
		actions: attrTag({ content: _content_resume("a2", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_html(`<button>send</button>${_el_mark($scope1_id, "a")}`);
			_script($scope1_id, "a1");
			_subscribe($actions_content__subscribers, _scope($scope1_id, { _: _scope_with_id($scope0_id) }));
		}, $scope0_id) })
	});
	_patch_child_end();
	_html(`<p>${_text_mark($scope0_id, "b", input.title, $wg__input_title, $scope0_reason, 1)}</p>`);
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a3", error);
	_scope($scope0_id, {
		g: error,
		B1: $actions_content__subscribers,
		a: _existing_scope($childScope)
	});
	$wg__input_title || _resume_branch($scope0_id);
}, 1);
