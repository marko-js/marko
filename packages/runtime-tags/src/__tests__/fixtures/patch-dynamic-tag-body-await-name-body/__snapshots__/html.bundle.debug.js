// tags/card.marko
const $template$2 = "<!><!><!>";
const $walks$2 = "b%c";
const $setup$2 = [[["PatchAwaitBody:#text/0", "__tests__/tags/card.marko/shell#2"]]];
_shells({
	"__tests__/tags/card.marko/content#1": "__tests__/tags/card.marko/content#1,<i>x</i>",
	"__tests__/tags/card.marko/shell#2": "__tests__/tags/card.marko/shell#2;b%;<!><!><!>",
	"__tests__/tags/card.marko": [$setup$2, ";b%;<!><!><!>"]
});
var card_default = _template("__tests__/tags/card.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_content = _client_guard($scope0_reason, 1), $wg__input_content = _write_guard($scope0_reason, 1), $wi__input_content = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_content__closures = new Set();
	_await($scope0_id, "#text/0", input.p, (x) => {
		const $scope1_id = _scope_id();
		_dynamic_tag($scope1_id, "#text/0", input.content, {}, 2, _content_resume("__tests__/tags/card.marko/content#1", () => {
			const $scope2_id = _scope_id();
			_scope_reason();
			_html("<i>x</i>");
		}, $scope1_id), 0, $wg__input_content, $scope0_reason, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/tags/card.marko/subscribe/input_content#0", $cg__input_content);
		$wi__input_content && _subscribe(_unfilled_if($scope0_reason, 1) && $input_content__closures, _scope($scope1_id, {}, "__tests__/tags/card.marko", "1:2"), $cg__input_content && "__tests__/tags/card.marko/subscribe/input_content#0", $wg__input_content);
	}, 1, 0, 1, $scope0_reason, 0);
	_scope($scope0_id, { "ClosureScopes:input_content/5": $wi__input_content && _unfilled_if($scope0_reason, 1) && $input_content__closures }, "__tests__/tags/card.marko", 0);
});

// tags/keeper.marko
const $template$1 = "<button class=toggle>toggle</button><!><!>";
const $walks$1 = " b%c";
const $setup$1 = [[], ["__tests__/tags/keeper.marko/effect#0"]];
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

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<main>${_w0}</main>`)($template$2);
const $walks = /*@__PURE__*/ ((_w0) => `D/${_w0}&l`)("b%c");
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$2]
];
_shells({
	"__tests__/template.marko/content#2": "__tests__/template.marko/content#2",
	"__tests__/template.marko/content#0": "__tests__/template.marko/content#0;b%;<!><!><!>",
	"__tests__/template.marko": [$setup, `;${((_w0) => `D/${_w0}&l`)("b%c")};${((_w0) => `<main>${_w0}</main>`)($template$2)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 3), $wg__input_note = _write_guard($scope0_reason, 3), $cg__input_on = _client_guard($scope0_reason, 2), $wg__input_on = _write_guard($scope0_reason, 2), $wi__input_on__OR__input_note = _write_if($scope0_reason, 0), $ui__input_on = _unfilled_if($scope0_reason, 2), $wi__input_on = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_note__closures = new Set();
	const $input_on__closures = new Set();
	_html("<main>");
	_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 1);
	card_default({
		p: input.p,
		content: _content("__tests__/template.marko/content#0", () => {
			const $scope1_reason = _scope_reason();
			const $scope1_id = _scope_id(), $scope1_page = _page_render();
			_dynamic_tag($scope1_id, "#text/0", _client_renders($scope0_reason, 2) ? 0 : input.on ? keeper_default : "div", {}, 2, _content_resume("__tests__/template.marko/content#2", () => {
				const $scope2_id = _scope_id();
				const $scope2_reason = _scope_reason();
				_html(`<em>${_text_mark($scope2_id, "#text/0", input.note, $wg__input_note, $scope0_reason, 3)}</em>`);
				_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope2_id, "__tests__/template.marko/subscribe/input_note#3", $cg__input_note);
				_subscribe(_unfilled_if($scope0_reason, 3) && $input_note__closures, _scope($scope2_id, { _: $wi__input_on__OR__input_note && _scope_with_id($scope1_id) }, "__tests__/template.marko", "5:8"), $cg__input_note && "__tests__/template.marko/subscribe/input_note#3", $wg__input_note);
				$wg__input_note || _resume_branch($scope2_id);
			}, $scope1_id, ($scope) => [$scope && ($scope1_page || _filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_note#4", "input_note"), { input_note: input.note }), $scope && { _: $scope($scope0_id) }]), 0, $wg__input_on, $scope0_reason, 2);
			$cg__input_on && _patch_render($scope1_id, "__tests__/template.marko/subscribe/input_on#1");
			$wi__input_on__OR__input_note && _subscribe(_unfilled_if($scope0_reason, 2) && $input_on__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:4"), $cg__input_on && "__tests__/template.marko/subscribe/input_on#1", $wg__input_on);
			$wg__input_on || $wi__input_on__OR__input_note && _resume_branch($scope1_id);
		}, $scope0_id, 0)
	});
	_patch_child_end();
	_html("</main>");
	_scope($scope0_id, {
		input_note: $wi__input_on && ($ui__input_on || _unfilled_if($scope0_reason, 3)) && input.note,
		"ClosureScopes:input_note/7": _write_if($scope0_reason, 3) && $input_note__closures,
		"ClosureScopes:input_on/6": $wi__input_on && $input_on__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { input_note: ["input.note"] }) || _filled_guard($scope0_reason, 3) && $ui__input_on && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note, !_server_guard($scope0_reason, 3)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_note#4", "input_note");
}, 1);
