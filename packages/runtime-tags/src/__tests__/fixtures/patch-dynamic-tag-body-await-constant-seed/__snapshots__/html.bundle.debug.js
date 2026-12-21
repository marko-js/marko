// tags/keeper.marko
const $template$2 = "<button class=toggle>toggle</button><!><!>";
const $walks$2 = " b%c";
const $setup$2 = [[], ["__tests__/tags/keeper.marko/effect#0"]];
_shells({ "__tests__/tags/keeper.marko": "__tests__/tags/keeper.marko !__tests__/tags/keeper.marko/effect#0; b%;<button class=toggle>toggle</button><!><!>" });
var keeper_default = _template("__tests__/tags/keeper.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_content = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = true;
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "#text/0", input.content, {}, 0, 0, 0, _write_guard($scope0_reason, 0));
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/tags/keeper.marko/setup/input_content#2");
			_scope($scope1_id, {}, "__tests__/tags/keeper.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/1");
	_script($scope0_id, "__tests__/tags/keeper.marko/effect#0");
	$fg__input_content && _patch_render($scope0_id, "__tests__/tags/keeper.marko/setup/input_content#2", "input_content");
	_patch_let($scope0_id, "__tests__/tags/keeper.marko/fill/open#1", open);
	_scope($scope0_id, {
		input_content: input.content,
		open
	}, "__tests__/tags/keeper.marko", 0, {
		input_content: ["input.content"],
		open: "1:6"
	}) || $fg__input_content && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 0));
});

// tags/card.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[["PatchAwaitBody:#text/0", "__tests__/tags/card.marko/shell#4"]]];
_shells({
	"__tests__/tags/card.marko/content#1": "__tests__/tags/card.marko/content#1",
	"__tests__/tags/card.marko/shell#4": "__tests__/tags/card.marko/shell#4;b%;<!><!><!>",
	"__tests__/tags/card.marko": [$setup$1, ";b%;<!><!><!>"]
});
var card_default = _template("__tests__/tags/card.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 4), $wg__input_v = _write_guard($scope0_reason, 2), $wg__input_note = _write_guard($scope0_reason, 4), $cg__input_v = _client_guard($scope0_reason, 2), $cg__input_on = _client_guard($scope0_reason, 3), $wg__input_on = _write_guard($scope0_reason, 3), $wi__input_v__OR__input_on__OR__input_note = _write_if($scope0_reason, 1), $ui__input_on2 = _unfilled_if($scope0_reason, 3), $wi__input_on = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_note__closures = new Set();
	const $input_on__closures = new Set();
	_await($scope0_id, "#text/0", input.v, (v) => {
		const $scope1_id = _scope_id(), $ui__input_on = _unfilled_if($scope0_reason, 3);
		const $await_content__v__closures = new Set();
		_filled_guard($scope0_reason, 2) && $ui__input_on && _patch_write($scope1_id, "PatchMarkedWrite:v", v, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope1_id, "__tests__/tags/card.marko/subscribers/v#6", "v");
		_dynamic_tag($scope1_id, "#text/0", _client_renders($scope0_reason, 3) ? 0 : input.on ? keeper_default : "div", {}, 2, _content_resume("__tests__/tags/card.marko/content#1", () => {
			const $scope2_id = _scope_id();
			const $scope2_reason = _scope_reason();
			_html(`<em>${_text_mark($scope2_id, "#text/0", input.note, $wg__input_note, $scope0_reason, 4)} ${_text_mark($scope2_id, "#text/1", v, $wg__input_v * 2, $scope0_reason, 2)}</em>`);
			_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope2_id, "__tests__/tags/card.marko/subscribe/input_note#2", $cg__input_note);
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "__tests__/tags/card.marko/subscribe/v#3", $cg__input_v);
			_subscribe(_unfilled_if($scope0_reason, 2) && $await_content__v__closures, _subscribe(_unfilled_if($scope0_reason, 4) && $input_note__closures, _scope($scope2_id, { _: $wi__input_v__OR__input_on__OR__input_note && _scope_with_id($scope1_id) }, "__tests__/tags/card.marko", "3:6"), $cg__input_note && "__tests__/tags/card.marko/subscribe/input_note#2", $wg__input_v || $wg__input_note), $cg__input_v && "__tests__/tags/card.marko/subscribe/v#3", $wg__input_v || $wg__input_note);
			$wg__input_v || $wg__input_note || _resume_branch($scope2_id);
		}, $scope1_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note) && _patch_subscribers($scope0_id, "__tests__/tags/card.marko/subscribers/input_note#5", "input_note"), { input_note: input.note }), $scope && ($scope0_page || _filled_guard($scope0_reason, 2) && _patch_write($scope1_id, "PatchMarkedWrite:v", v) && _patch_subscribers($scope1_id, "__tests__/tags/card.marko/subscribers/v#6", "v"), {
			v,
			_: $scope($scope0_id)
		})]), 0, $wg__input_on, $scope0_reason, 3);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope1_id, "__tests__/tags/card.marko/subscribe/input_on#0", $cg__input_on);
		$wi__input_v__OR__input_on__OR__input_note && _subscribe($ui__input_on && $input_on__closures, _scope($scope1_id, {
			v: $wi__input_on && ($ui__input_on || _unfilled_if($scope0_reason, 2)) && v,
			"ClosureScopes:v/8": _write_if($scope0_reason, 2) && $await_content__v__closures
		}, "__tests__/tags/card.marko", "2:2", { v: "2:8" }), $cg__input_on && "__tests__/tags/card.marko/subscribe/input_on#0", $wg__input_on);
		$wg__input_on || $wi__input_v__OR__input_on__OR__input_note && _resume_branch($scope1_id);
	}, 1, 0, 1, $scope0_reason, 2);
	_scope($scope0_id, {
		input_note: $wi__input_on && ($ui__input_on2 || _unfilled_if($scope0_reason, 4)) && input.note,
		"ClosureScopes:input_note/7": _write_if($scope0_reason, 4) && $input_note__closures,
		"ClosureScopes:input_on/6": $wi__input_on && $ui__input_on2 && $input_on__closures
	}, "__tests__/tags/card.marko", 0, { input_note: ["input.note"] }) || _filled_guard($scope0_reason, 4) && $ui__input_on2 && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note, !_server_guard($scope0_reason, 4)) && _patch_subscribers($scope0_id, "__tests__/tags/card.marko/subscribers/input_note#5", "input_note");
});

// template.marko
const $template = "<main></main>";
const $walks = " b";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko; ;<main></main>",
	"__tests__/template.marko/shell#0": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_on = _updates_from($scope0_reason, 2), $wg__input_show = _write_guard($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 1), $wi__input_show = _write_if($scope0_reason, 1), $fg__input_on = _filled_guard($scope0_reason, 2), $fg__input_v = _filled_guard($scope0_reason, 3), $cg__input_show = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_html("<main>");
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason($uf__input_on << 1 | _updates_from($scope0_reason, 0) << 3 | _updates_from($scope0_reason, 3) << 5 | $uf__input_on << 7);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			card_default({
				note: "n",
				on: input.on,
				v: input.v
			});
			_patch_child_end();
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_on#1");
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_v#2");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "2:4");
			return 0;
		}
	}, $scope0_id, "#main/0", 1, $wg__input_show, 1, 0, 0, ["__tests__/template.marko/shell#0"], $scope0_reason, 1);
	_html(`</main>${_el_mark($scope0_id, "#main/0", $wg__input_show)}`);
	$fg__input_on && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko/setup/input_on#1", "input_on");
	$fg__input_v && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko/setup/input_v#2", "input_v");
	_scope($scope0_id, {
		input_on: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.on,
		input_v: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.v
	}, "__tests__/template.marko", 0, {
		input_on: ["input.on"],
		input_v: ["input.v"]
	}) || ($fg__input_on && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_on", input.on, !_server_guard($scope0_reason, 2)), $fg__input_v && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_v", input.v, !_server_guard($scope0_reason, 3)));
}, 1);
