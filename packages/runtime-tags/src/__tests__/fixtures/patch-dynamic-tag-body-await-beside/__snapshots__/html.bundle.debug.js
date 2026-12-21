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
const $template = "<main><!><!></main>";
const $walks = "D%b%l";
const $setup = [[["PatchAwaitBody:#text/0", "__tests__/template.marko/shell#6"]]];
_shells({
	"__tests__/template.marko/content#4": "__tests__/template.marko/content#4",
	"__tests__/template.marko/content#1": "__tests__/template.marko/content#1",
	"__tests__/template.marko/shell#6": "__tests__/template.marko/shell#6;b%;<!><!><!>",
	"__tests__/template.marko": [$setup, ";D%b%;<main><!><!></main>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 4), $wg__input_v = _write_guard($scope0_reason, 2), $wg__input_note = _write_guard($scope0_reason, 4), $cg__input_v = _client_guard($scope0_reason, 2), $cg__input_on = _client_guard($scope0_reason, 3), $wg__input_on = _write_guard($scope0_reason, 3), $wi__input_v__OR__input_on__OR__input_note = _write_if($scope0_reason, 1), $ui__input_on2 = _unfilled_if($scope0_reason, 3), $wi__input_on = _write_if($scope0_reason, 3), $wi__input_note = _write_if($scope0_reason, 4);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_note__closures = new Set();
	const $input_on__closures = new Set();
	_html("<main>");
	_await($scope0_id, "#text/0", input.v, (v) => {
		const $scope1_id = _scope_id(), $ui__input_on = _unfilled_if($scope0_reason, 3);
		const $await_content__v__closures = new Set();
		_filled_guard($scope0_reason, 2) && $ui__input_on && _patch_write($scope1_id, "PatchMarkedWrite:v", v, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope1_id, "__tests__/template.marko/subscribers/v#8", "v");
		_dynamic_tag($scope1_id, "#text/0", _client_renders($scope0_reason, 3) ? 0 : input.on ? card_default : "div", {}, 2, _content_resume("__tests__/template.marko/content#1", () => {
			const $scope2_id = _scope_id();
			const $scope2_reason = _scope_reason();
			_html(`<em>${_text_mark($scope2_id, "#text/0", input.note, $wg__input_note, $scope0_reason, 4)} ${_text_mark($scope2_id, "#text/1", v, $wg__input_v * 2, $scope0_reason, 2)}</em>`);
			_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope2_id, "__tests__/template.marko/subscribe/input_note#2", $cg__input_note);
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "__tests__/template.marko/subscribe/v#3", $cg__input_v);
			_subscribe(_unfilled_if($scope0_reason, 2) && $await_content__v__closures, _subscribe(_unfilled_if($scope0_reason, 4) && $input_note__closures, _scope($scope2_id, { _: $wi__input_v__OR__input_on__OR__input_note && _scope_with_id($scope1_id) }, "__tests__/template.marko", "4:8"), $cg__input_note && "__tests__/template.marko/subscribe/input_note#2", $wg__input_v || $wg__input_note), $cg__input_v && "__tests__/template.marko/subscribe/v#3", $wg__input_v || $wg__input_note);
			$wg__input_v || $wg__input_note || _resume_branch($scope2_id);
		}, $scope1_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_note#7", "input_note"), { input_note: input.note }), $scope && ($scope0_page || _filled_guard($scope0_reason, 2) && _patch_write($scope1_id, "PatchMarkedWrite:v", v) && _patch_subscribers($scope1_id, "__tests__/template.marko/subscribers/v#8", "v"), {
			v,
			_: $scope($scope0_id)
		})]), 0, $wg__input_on, $scope0_reason, 3);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_on#0", $cg__input_on);
		$wi__input_v__OR__input_on__OR__input_note && _subscribe($ui__input_on && $input_on__closures, _scope($scope1_id, {
			v: $wi__input_on && ($ui__input_on || _unfilled_if($scope0_reason, 2)) && v,
			"ClosureScopes:v/9": _write_if($scope0_reason, 2) && $await_content__v__closures
		}, "__tests__/template.marko", "3:4", { v: "3:10" }), $cg__input_on && "__tests__/template.marko/subscribe/input_on#0", $wg__input_on);
		$wg__input_on || $wi__input_v__OR__input_on__OR__input_note && _resume_branch($scope1_id);
	}, 1, 0, 1, $scope0_reason, 2);
	_dynamic_tag($scope0_id, "#text/1", _client_renders($scope0_reason, 3) ? 0 : input.on ? card_default : "div", {}, 10, _content_resume("__tests__/template.marko/content#4", () => {
		const $scope3_id = _scope_id();
		const $scope3_reason = _scope_reason();
		_html(`<b>${_text_mark($scope3_id, "#text/0", input.note, $wg__input_note, $scope0_reason, 4)}</b>`);
		_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope3_id, "__tests__/template.marko/subscribe/input_note#5", $cg__input_note);
		_subscribe(_unfilled_if($scope0_reason, 4) && $input_note__closures, _scope($scope3_id, {
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
			"ClosureSignalIndex:input_note/8": $wi__input_note && 1
		}, "__tests__/template.marko", "6:6"), $cg__input_note && "__tests__/template.marko/subscribe/input_note#5", $wg__input_note);
		$wg__input_note || _resume_branch($scope3_id);
	}, $scope0_id, ($scope2) => [$scope2 && ($scope0_page || _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_note#7", "input_note"), { input_note: input.note })]), 0, $wg__input_on, $scope0_reason, 3);
	_html("</main>");
	_scope($scope0_id, {
		input_note: $wi__input_on && ($ui__input_on2 || _unfilled_if($scope0_reason, 4)) && input.note,
		"ClosureScopes:input_note/8": $wi__input_note && $input_note__closures,
		"ClosureScopes:input_on/7": $wi__input_on && $ui__input_on2 && $input_on__closures
	}, "__tests__/template.marko", 0, { input_note: ["input.note"] }) || _filled_guard($scope0_reason, 4) && $ui__input_on2 && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note, !_server_guard($scope0_reason, 4)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_note#7", "input_note");
}, 1);
