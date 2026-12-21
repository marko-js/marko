// tags/card.marko
const $template$1 = "<button class=toggle>toggle</button><!><!>";
const $walks$1 = " b%c";
const $setup$1 = [[], ["__tests__/tags/card.marko/effect#0"]];
_shells({ "__tests__/tags/card.marko": "__tests__/tags/card.marko !__tests__/tags/card.marko/effect#0; b%;<button class=toggle>toggle</button><!><!>" });
var card_default = _template("__tests__/tags/card.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_content = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = true;
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "#text/0", input.content, {}, 0, 0, 0, _write_guard($scope0_reason, 0));
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/tags/card.marko/setup/input_content#2");
			_scope($scope1_id, {}, "__tests__/tags/card.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/1");
	_script($scope0_id, "__tests__/tags/card.marko/effect#0");
	$fg__input_content && _patch_render($scope0_id, "__tests__/tags/card.marko/setup/input_content#2", "input_content");
	_patch_let($scope0_id, "__tests__/tags/card.marko/fill/open#1", open);
	_scope($scope0_id, {
		input_content: input.content,
		open
	}, "__tests__/tags/card.marko", 0, {
		input_content: ["input.content"],
		open: "1:6"
	}) || $fg__input_content && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 0));
});

// template.marko
const $template = "<main></main>";
const $walks = " b";
const $setup = [[]];
_shells({
	"__tests__/template.marko/content#3": "__tests__/template.marko/content#3 >>>#childScope/0>",
	"__tests__/template.marko/shell#7": "__tests__/template.marko/shell#7;b%;<!><!><!>",
	"__tests__/template.marko": "__tests__/template.marko; ;<main></main>",
	"__tests__/template.marko/shell#5": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko/shell#7"]]], ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 3), $wg__input_note = _write_guard($scope0_reason, 3), $cg__input_on = _client_guard($scope0_reason, 6), $wg__input_on = _write_guard($scope0_reason, 6), $wi__input_show__OR__input_on = _write_if($scope0_reason, 0), $wg__input_show = _write_guard($scope0_reason, 4), $ui__input_show = _unfilled_if($scope0_reason, 4), $ui__input_on = _unfilled_if($scope0_reason, 6), $wi__input_show = _write_if($scope0_reason, 4), $ui__input_show__OR__input_on = _unfilled_if($scope0_reason, 0), $fg__input_v = _filled_guard($scope0_reason, 5), $cg__input_show = _client_guard($scope0_reason, 4);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_note__closures = new Set();
	let $input_on__closures;
	const Body = { content: _content("__tests__/template.marko/content#0", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<em>${_text_mark($scope1_id, "#text/0", input.note, $wg__input_note, $scope0_reason, 3)}</em>`);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_note#1", $cg__input_note);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_note__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "2:2"), $cg__input_note && "__tests__/template.marko/subscribe/input_note#1", $wg__input_note);
		$wg__input_note || _resume_branch($scope1_id);
	}, $scope0_id) };
	_html("<main>");
	_if(() => {
		if (input.show) {
			const $scope2_id = _scope_id();
			$input_on__closures ||= new Set();
			_await($scope2_id, "#text/0", input.v, (v) => {
				const $scope3_id = _scope_id();
				_dynamic_tag($scope3_id, "#text/0", _client_renders($scope0_reason, 6) ? 0 : input.on ? card_default : "div", {}, 10, _content_resume("__tests__/template.marko/content#3", () => {
					const $scope4_id = _scope_id();
					const $scope4_reason = _scope_reason();
					const $childScope = _peek_scope_id($scope4_id, "#childScope/0", 0, 0, $scope0_id);
					Body.content({});
					_patch_child_end($childScope, $scope0_id);
					_scope($scope4_id, {
						_: $wi__input_show__OR__input_on && _scope_with_id($scope3_id),
						"#childScope/0": _existing_scope($childScope)
					}, "__tests__/template.marko", "6:10");
				}, $scope3_id, ($scope) => [
					$scope && ($scope0_page || _filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_note#4", "input_note"), { input_note: input.note }),
					$scope && { _: $scope($scope0_id) },
					$scope && { _: $scope($scope2_id) }
				]), 0, $wg__input_on, $scope0_reason, 6);
				_unfilled_if($scope0_reason, 6) && _patch_subscribe($scope3_id, "__tests__/template.marko/subscribe/input_on#2", $cg__input_on);
				$wi__input_show__OR__input_on && _subscribe(_unfilled_if($scope0_reason, 6) && $input_on__closures, _scope($scope3_id, {}, "__tests__/template.marko", "5:6"), $cg__input_on && "__tests__/template.marko/subscribe/input_on#2", $wg__input_on);
				$wg__input_on || $wi__input_show__OR__input_on && _resume_branch($scope3_id);
			}, 1, 0, 0, $scope0_reason, 5);
			_client_guard($scope0_reason, 5) && _patch_render($scope2_id, "__tests__/template.marko/setup/input_v#6");
			_write_if($scope0_reason, 2) && _scope($scope2_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:4");
			return 0;
		}
	}, $scope0_id, "#main/0", 1, $wg__input_show, 1, 0, 0, ["__tests__/template.marko/shell#5"], $scope0_reason, 4);
	_html(`</main>${_el_mark($scope0_id, "#main/0", $wg__input_show)}`);
	$fg__input_v && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko/setup/input_v#6", "input_v");
	_scope($scope0_id, {
		input_note: $wi__input_show__OR__input_on && ($ui__input_show__OR__input_on || _unfilled_if($scope0_reason, 3)) && input.note,
		input_v: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 5)) && input.v,
		input_on: $wi__input_show && ($ui__input_show || $ui__input_on) && input.on,
		"ClosureScopes:input_note/7": _write_if($scope0_reason, 3) && $input_note__closures,
		"ClosureScopes:input_on/9": _write_if($scope0_reason, 6) && ($ui__input_on || $ui__input_show) && $input_on__closures
	}, "__tests__/template.marko", 0, {
		input_note: ["input.note"],
		input_v: ["input.v"],
		input_on: ["input.on"]
	}) || (_filled_guard($scope0_reason, 3) && $ui__input_show__OR__input_on && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note, !_server_guard($scope0_reason, 3)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_note#4", "input_note"), $fg__input_v && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_v", input.v, !_server_guard($scope0_reason, 5)), _filled_guard($scope0_reason, 6) && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_on", input.on, !_server_guard($scope0_reason, 6)) && $cg__input_show && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_on#8", "input_on"));
}, 1);
