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
	"__tests__/template.marko/content#2": "__tests__/template.marko/content#2",
	"__tests__/template.marko/shell#8": "__tests__/template.marko/shell#8;b%;<!><!><!>",
	"__tests__/template.marko": "__tests__/template.marko; ;<main></main>",
	"__tests__/template.marko/shell#5": [[[["PatchAwaitBody:#text/1", "__tests__/template.marko/shell#8"]]], "; b%;<div></div><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 5), $wg__input_note = _write_guard($scope0_reason, 5), $wg__input_v = _write_guard($scope0_reason, 6), $cg__input_v = _client_guard($scope0_reason, 6), $cg__input_on = _client_guard($scope0_reason, 7), $wg__input_on = _write_guard($scope0_reason, 7), $wi__input_show__OR__input_note__OR__input_v__OR__input_on = _write_if($scope0_reason, 3), $wg__input_show = _write_guard($scope0_reason, 4), $ui__input_show = _unfilled_if($scope0_reason, 4), $wi__input_show = _write_if($scope0_reason, 4), $ui__input_on2 = _unfilled_if($scope0_reason, 7), $sg__input_note = _server_guard($scope0_reason, 5), $sg__input_v = _server_guard($scope0_reason, 6), $fg__input_note2 = _filled_guard($scope0_reason, 5), $cg__input_show = _client_guard($scope0_reason, 4), $fg__input_v = _filled_guard($scope0_reason, 6), $wi__input_on = _write_if($scope0_reason, 7);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	let $input_on__closures;
	_html("<main>");
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id(), $fg__input_note = _filled_guard($scope0_reason, 5);
			const $if_content__x__closures = new Set();
			$input_on__closures ||= new Set();
			const x = input.note + "!";
			$fg__input_note && _patch_write($scope1_id, "PatchMarkedWrite:x", x, !$sg__input_note) && _patch_subscribers($scope1_id, "__tests__/template.marko/subscribers/x#10", "x");
			_html(`<div></div>${_el_mark($scope1_id, "#div/0")}`);
			_await($scope1_id, "#text/1", input.v, (v) => {
				const $scope2_id = _scope_id(), $ui__input_on = _unfilled_if($scope0_reason, 7);
				const $await_content__v__closures = new Set();
				_filled_guard($scope0_reason, 6) && $ui__input_on && _patch_write($scope2_id, "PatchMarkedWrite:v", v, !$sg__input_v) && _patch_subscribers($scope2_id, "__tests__/template.marko/subscribers/v#11", "v");
				_dynamic_tag($scope2_id, "#text/0", _client_renders($scope0_reason, 7) ? 0 : input.on ? card_default : "div", {}, 2, _content_resume("__tests__/template.marko/content#2", () => {
					const $scope3_id = _scope_id();
					const $scope3_reason = _scope_reason();
					_html(`<em>${_text_mark($scope3_id, "#text/0", x, $wg__input_note, $scope0_reason, 5)} ${_text_mark($scope3_id, "#text/1", v, $wg__input_v * 2, $scope0_reason, 6)}</em>`);
					_unfilled_if($scope0_reason, 5) && _patch_subscribe($scope3_id, "__tests__/template.marko/subscribe/x#3", $cg__input_note);
					_unfilled_if($scope0_reason, 6) && _patch_subscribe($scope3_id, "__tests__/template.marko/subscribe/v#4", $cg__input_v);
					_subscribe(_unfilled_if($scope0_reason, 6) && $await_content__v__closures, _subscribe(_unfilled_if($scope0_reason, 5) && $if_content__x__closures, _scope($scope3_id, { _: _write_if($scope0_reason, 2) && _scope_with_id($scope2_id) }, "__tests__/template.marko", "8:10"), $cg__input_note && "__tests__/template.marko/subscribe/x#3", $wg__input_note || $wg__input_v), $cg__input_v && "__tests__/template.marko/subscribe/v#4", $wg__input_note || $wg__input_v);
					$wg__input_note || $wg__input_v || _resume_branch($scope3_id);
				}, $scope2_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 6) && _patch_write($scope2_id, "PatchMarkedWrite:v", v) && _patch_subscribers($scope2_id, "__tests__/template.marko/subscribers/v#11", "v"), { v })]), 0, $wg__input_on, $scope0_reason, 7);
				_unfilled_if($scope0_reason, 7) && _patch_subscribe($scope2_id, "__tests__/template.marko/subscribe/input_on#1", $cg__input_on);
				$wi__input_show__OR__input_note__OR__input_v__OR__input_on && _subscribe($ui__input_on && $input_on__closures, _scope($scope2_id, {
					v: $wi__input_on && ($ui__input_on || _unfilled_if($scope0_reason, 6)) && v,
					"ClosureScopes:v/11": _write_if($scope0_reason, 6) && $await_content__v__closures
				}, "__tests__/template.marko", "7:6", { v: "7:12" }), $cg__input_on && "__tests__/template.marko/subscribe/input_on#1", $wg__input_on);
				$wg__input_on || $wi__input_show__OR__input_note__OR__input_v__OR__input_on && _resume_branch($scope2_id);
			}, 1, 0, 0, $scope0_reason, 6);
			_script($scope1_id, "__tests__/template.marko/effect/x#0", 1, $fg__input_note);
			$cg__input_note && _patch_render($scope1_id, "__tests__/template.marko/setup/input_note#6");
			$cg__input_v && _patch_render($scope1_id, "__tests__/template.marko/setup/input_v#7");
			_scope($scope1_id, {
				x,
				_: $wi__input_show__OR__input_note__OR__input_v__OR__input_on && _scope_with_id($scope0_id),
				"ClosureScopes:x/10": _write_if($scope0_reason, 5) && $if_content__x__closures
			}, "__tests__/template.marko", "3:4", { x: "4:12" });
			return 0;
		}
	}, $scope0_id, "#main/0", 1, $wg__input_show, 1, 0, 0, ["__tests__/template.marko/shell#5"], $scope0_reason, 4);
	_html(`</main>${_el_mark($scope0_id, "#main/0", $wg__input_show)}`);
	$fg__input_note2 && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko/setup/input_note#6", "input_note");
	$fg__input_v && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko/setup/input_v#7", "input_v");
	_scope($scope0_id, {
		input_note: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 5)) && input.note,
		input_v: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 6)) && input.v,
		input_on: $wi__input_show && ($ui__input_show || $ui__input_on2) && input.on,
		"ClosureScopes:input_on/9": $wi__input_on && ($ui__input_on2 || $ui__input_show) && $input_on__closures
	}, "__tests__/template.marko", 0, {
		input_note: ["input.note"],
		input_v: ["input.v"],
		input_on: ["input.on"]
	}) || ($fg__input_note2 && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note, !$sg__input_note), $fg__input_v && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_v", input.v, !$sg__input_v), _filled_guard($scope0_reason, 7) && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_on", input.on, !_server_guard($scope0_reason, 7)) && $cg__input_show && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_on#9", "input_on"));
}, 1);
