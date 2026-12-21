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
	"__tests__/template.marko/content#1": "__tests__/template.marko/content#1",
	"__tests__/template.marko": "__tests__/template.marko; ;<main></main>",
	"__tests__/template.marko/shell#3": "__tests__/template.marko/shell#3; b%;<div></div><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 2), $wg__input_note = _write_guard($scope0_reason, 2), $wi__input_note__OR__input_on = _write_if($scope0_reason, 0), $wg__input_show = _write_guard($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 1), $wi__input_show = _write_if($scope0_reason, 1), $sg__input_note = _server_guard($scope0_reason, 2), $fg__input_note2 = _filled_guard($scope0_reason, 2), $fg__input_on = _filled_guard($scope0_reason, 3), $cg__input_show = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_html("<main>");
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id(), $fg__input_note = _filled_guard($scope0_reason, 2);
			const $if_content__x__closures = new Set();
			const x = input.note + "!";
			$fg__input_note && _patch_write($scope1_id, "PatchMarkedWrite:x", x, !$sg__input_note) && _patch_subscribers($scope1_id, "__tests__/template.marko/subscribers/x#6", "x");
			_html(`<div></div>${_el_mark($scope1_id, "#div/0")}`);
			_dynamic_tag($scope1_id, "#text/1", _client_renders($scope0_reason, 3) ? 0 : input.on ? card_default : "div", {}, 2, _content_resume("__tests__/template.marko/content#1", () => {
				const $scope2_id = _scope_id();
				const $scope2_reason = _scope_reason();
				_html(`<em>${_text_mark($scope2_id, "#text/0", x, $wg__input_note, $scope0_reason, 2)}</em>`);
				_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "__tests__/template.marko/subscribe/x#2", $cg__input_note);
				_subscribe(_unfilled_if($scope0_reason, 2) && $if_content__x__closures, _scope($scope2_id, { _: $wi__input_note__OR__input_on && _scope_with_id($scope1_id) }, "__tests__/template.marko", "7:8"), $cg__input_note && "__tests__/template.marko/subscribe/x#2", $wg__input_note);
				$wg__input_note || _resume_branch($scope2_id);
			}, $scope1_id), 0, _write_guard($scope0_reason, 3), $scope0_reason, 3);
			_script($scope1_id, "__tests__/template.marko/effect/x#0", 1, $fg__input_note);
			$cg__input_note && _patch_render($scope1_id, "__tests__/template.marko/setup/input_note#4");
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_on#5");
			_scope($scope1_id, {
				x,
				_: $wi__input_note__OR__input_on && _scope_with_id($scope0_id),
				"ClosureScopes:x/8": _write_if($scope0_reason, 2) && $if_content__x__closures
			}, "__tests__/template.marko", "3:4", { x: "4:12" });
			return 0;
		}
	}, $scope0_id, "#main/0", 1, $wg__input_show, 1, 0, 0, ["__tests__/template.marko/shell#3"], $scope0_reason, 1);
	_html(`</main>${_el_mark($scope0_id, "#main/0", $wg__input_show)}`);
	$fg__input_note2 && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko/setup/input_note#4", "input_note");
	$fg__input_on && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko/setup/input_on#5", "input_on");
	_scope($scope0_id, {
		input_note: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.note,
		input_on: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.on
	}, "__tests__/template.marko", 0, {
		input_note: ["input.note"],
		input_on: ["input.on"]
	}) || ($fg__input_note2 && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note, !$sg__input_note), $fg__input_on && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_on", input.on, !_server_guard($scope0_reason, 3)));
}, 1);
