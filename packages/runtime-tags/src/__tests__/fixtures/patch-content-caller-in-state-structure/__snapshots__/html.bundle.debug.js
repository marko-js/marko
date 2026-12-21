// tags/text-area.marko
const $template$1 = "<textarea></textarea><!><!>";
const $walks$1 = " b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/text-area.marko": "__tests__/tags/text-area.marko; b%;<textarea></textarea><!><!>",
	"__tests__/tags/text-area.marko/shell#1": "__tests__/tags/text-area.marko/shell#1;D l%;<span> </span><!><!>"
});
var text_area_default = _template("__tests__/tags/text-area.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_error = _write_guard($scope0_reason, 2), $fg__input_onKeyDown = _filled_guard($scope0_reason, 1), $ui__input_error = _unfilled_if($scope0_reason, 2), $fg__input_actions = _filled_guard($scope0_reason, 3), $cg__input_error = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_html(`<textarea></textarea>${_el_mark($scope0_id, "#textarea/0")}`);
	_if(() => {
		if (input.error) {
			const $scope1_id = _scope_id();
			_html(`<span>${_text_mark($scope1_id, "#text/0", input.error, $wg__input_error, $scope0_reason, 2)}</span>`);
			_dynamic_tag($scope1_id, "#text/1", input.actions, {}, 2, 0, 0, _write_guard($scope0_reason, 3), $scope0_reason, 3);
			$cg__input_error && _patch_render($scope1_id, "__tests__/tags/text-area.marko/setup/input_error#2");
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "__tests__/tags/text-area.marko/setup/input_actions#3");
			_scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/tags/text-area.marko", "2:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, $wg__input_error, 1, 0, 0, ["__tests__/tags/text-area.marko/shell#1"], $scope0_reason, 2);
	_script($scope0_id, "__tests__/tags/text-area.marko/effect/input_onKeyDown#0", 1, $fg__input_onKeyDown);
	$fg__input_actions && $cg__input_error && _patch_render($scope0_id, "__tests__/tags/text-area.marko/setup/input_actions#3", "input_actions");
	_scope($scope0_id, {
		input_onKeyDown: input.onKeyDown,
		input_actions: _write_if($scope0_reason, 2) && ($ui__input_error || _unfilled_if($scope0_reason, 3)) && input.actions
	}, "__tests__/tags/text-area.marko", 0, {
		input_onKeyDown: ["input.onKeyDown"],
		input_actions: ["input.actions"]
	}) || ($fg__input_onKeyDown && _patch_write($scope0_id, "PatchMarkedWrite:input_onKeyDown", input.onKeyDown, !_server_guard($scope0_reason, 1)), $fg__input_actions && $ui__input_error && _patch_write($scope0_id, "PatchMarkedWrite:input_actions", input.actions, !_server_guard($scope0_reason, 3)));
});

// template.marko
const $template = "<!><!><button class=toggle>toggle</button>";
const $walks = "b%b b";
const $setup = [[], ["__tests__/template.marko/effect#1"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#1;b%b ;<!><!><button class=toggle>toggle</button>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_error = _updates_from($scope0_reason, 0), $fg__input_error = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = true;
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			const $actions_content__subscribers = new Set();
			_set_scope_reason($uf__input_error << 1 | $uf__input_error << 5);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			text_area_default({
				error: input.error,
				onKeyDown: _resume_scoped(function() {
					(($send) => $send())(_el_read_error).click();
				}, "__tests__/template.marko/fn/$onKeyDown#0", $scope1_id),
				actions: attrTag({ content: _content_resume("__tests__/template.marko/content#2", () => {
					_scope_reason();
					const $scope2_id = _scope_id();
					_html(`<button>send</button>${_el_mark($scope2_id, "#button/0")}`);
					_subscribe($actions_content__subscribers, _scope($scope2_id, {}, "__tests__/template.marko", "9:6"));
				}, $scope1_id) })
			});
			_patch_child_end();
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_error#4");
			_scope($scope1_id, {
				"ClosureScopes:2": $actions_content__subscribers,
				"#childScope/0": _write_if($scope0_reason, 0) && _existing_scope($childScope)
			}, "__tests__/template.marko", "2:2");
			return 0;
		}
	}, $scope0_id, "#text/0");
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	$fg__input_error && _patch_render($scope0_id, "__tests__/template.marko/setup/input_error#4", "input_error");
	_patch_let($scope0_id, "__tests__/template.marko/fill/open#3", open);
	_scope($scope0_id, {
		input_error: input.error,
		open
	}, "__tests__/template.marko", 0, {
		input_error: ["input.error"],
		open: "1:6"
	}) || $fg__input_error && _patch_write($scope0_id, "PatchMarkedWrite:input_error", input.error, !_server_guard($scope0_reason, 0));
}, 1);
