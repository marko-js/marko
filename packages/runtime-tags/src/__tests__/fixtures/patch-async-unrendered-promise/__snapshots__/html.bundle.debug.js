// tags/card.marko
const $template$1 = "<div> </div>";
const $walks$1 = "D l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/card.marko": "__tests__/tags/card.marko;D ;<div> </div>" });
var card_default = _template("__tests__/tags/card.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<div>${_text_mark($scope0_id, "#text/0", input.user.name, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</div>`);
	_scope($scope0_id, {}, "__tests__/tags/card.marko", 0);
});

// template.marko
const $template = "<button class=inc> </button><!><!><!><p>end</p>";
const $walks = " D l%b%b%c";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko/shell#14": "__tests__/template.marko/shell#14;D ;<p> </p>",
	"__tests__/template.marko/shell#13": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l")};${$template$1}`],
	"__tests__/template.marko/content#4": "__tests__/template.marko/content#4",
	"__tests__/template.marko/shell#12": "__tests__/template.marko/shell#12;D ;<p> </p>",
	"__tests__/template.marko/content#2": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko/shell#14"]]]],
	"__tests__/template.marko/shell#9": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko/shell#13"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0; D l%b%b%;<button class=inc> </button><!><!><!><p>end</p>",
	"__tests__/template.marko/shell#6": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko/shell#12"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko/shell#8": [[[[
		"PatchTryBody:#text/0",
		"__tests__/template.marko/shell#9",
		"__tests__/template.marko/content#4"
	]]], ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_show__OR__input_card = _write_if($scope0_reason, 1), $wg__input_show = _write_guard($scope0_reason, 3), $wi__input_tag__OR__input_boxed = _write_if($scope0_reason, 2), $ui__input_show = _unfilled_if($scope0_reason, 3), $ui__input_card = _unfilled_if($scope0_reason, 5), $wi__input_show = _write_if($scope0_reason, 3), $ui__input_tag = _unfilled_if($scope0_reason, 6), $fg__input_user = _filled_guard($scope0_reason, 4), $cg__input_show = _client_guard($scope0_reason, 3);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	let $input_card__closures;
	const $input_boxed__closures = new Set();
	let n = 0;
	_html(`<button class=inc>${_text_mark($scope0_id, "#text/1", n)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_await($scope1_id, "#text/0", input.user, (user) => {
				const $scope5_id = _scope_id();
				_html(`<p>${_text_mark($scope5_id, "#text/0", user.name, _write_guard($scope0_reason, 4), $scope0_reason, 4)}</p>`);
				_scope($scope5_id, {}, "__tests__/template.marko", "4:4");
			}, 1, 0, 0, $scope0_reason, 4);
			_client_guard($scope0_reason, 4) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_user#7");
			_write_if($scope0_reason, 0) && _scope($scope1_id, { _: _write_if($scope0_reason, 4) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/2", 1, $wg__input_show, 1, 0, 0, ["__tests__/template.marko/shell#6"], $scope0_reason, 3);
	_if(() => {
		if (input.show) {
			const $scope2_id = _scope_id();
			$input_card__closures ||= new Set();
			_try($scope2_id, "#text/0", () => {
				const $scope3_reason = _scope_reason();
				const $scope3_id = _scope_id();
				_await($scope3_id, "#text/0", input.card, (user) => {
					const $scope7_id = _scope_id();
					_set_scope_reason(_updates_from($scope0_reason, 5) << 1);
					const $childScope = _peek_scope_id($scope7_id, "#childScope/0", 0);
					card_default({ user });
					_patch_child_end();
					_scope($scope7_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", "8:6");
				}, 1, 0, 0, $scope0_reason, 5);
				_unfilled_if($scope0_reason, 5) && _patch_subscribe($scope3_id, "__tests__/template.marko/subscribe/input_card#1", 1);
				$wi__input_show__OR__input_card && _subscribe(_unfilled_if($scope0_reason, 5) && $input_card__closures, _scope($scope3_id, { _: _scope_with_id($scope2_id) }, "__tests__/template.marko", "7:4"), _client_guard($scope0_reason, 5) && "__tests__/template.marko/subscribe/input_card#1", 0);
				$wi__input_show__OR__input_card && _resume_branch($scope3_id);
			}, void 0, (err) => {
				_scope_reason();
				const $scope6_id = _scope_id();
				_html("<b>failed</b>");
			}, 0, "__tests__/template.marko/content#4", "__tests__/template.marko/shell#9");
			$wi__input_show__OR__input_card && _scope($scope2_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "6:2");
			return 0;
		}
	}, $scope0_id, "#text/3", 1, $wg__input_show, 1, 0, 0, ["__tests__/template.marko/shell#8"], $scope0_reason, 3);
	_dynamic_tag($scope0_id, "#text/4", input.tag, { class: "box" }, 9, _content_resume("__tests__/template.marko/content#2", () => {
		const $scope4_id = _scope_id();
		const $scope4_reason = _scope_reason();
		_await($scope4_id, "#text/0", input.boxed, (user) => {
			const $scope8_id = _scope_id();
			_html(`<p>${_text_mark($scope8_id, "#text/0", user.name, _write_guard($scope0_reason, 7), $scope0_reason, 7)}</p>`);
			_scope($scope8_id, {}, "__tests__/template.marko", "13:4");
		}, 1, 0, 0, $scope0_reason, 7);
		_unfilled_if($scope0_reason, 7) && _patch_subscribe($scope4_id, "__tests__/template.marko/subscribe/input_boxed#3", 1);
		$wi__input_tag__OR__input_boxed && _subscribe(_unfilled_if($scope0_reason, 7) && $input_boxed__closures, _scope($scope4_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "12:4"), _client_guard($scope0_reason, 7) && "__tests__/template.marko/subscribe/input_boxed#3", 0);
		$wi__input_tag__OR__input_boxed && _resume_branch($scope4_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 7) && _patch_write($scope0_id, "PatchMarkedWrite:input_boxed", input.boxed) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_boxed#11", "input_boxed"), { input_boxed: input.boxed })]), 0, _write_guard($scope0_reason, 6), $scope0_reason, 6);
	_html("<p>end</p>");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	$fg__input_user && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko/setup/input_user#7", "input_user");
	_patch_let($scope0_id, "__tests__/template.marko/fill/n#5", n);
	_scope($scope0_id, {
		input_user: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 4)) && input.user,
		input_card: $wi__input_show && ($ui__input_show || $ui__input_card) && input.card,
		input_boxed: _write_if($scope0_reason, 6) && ($ui__input_tag || _unfilled_if($scope0_reason, 7)) && input.boxed,
		n,
		"ClosureScopes:input_card/14": _write_if($scope0_reason, 5) && ($ui__input_card || $ui__input_show) && $input_card__closures,
		"ClosureScopes:input_boxed/15": _write_if($scope0_reason, 7) && $input_boxed__closures
	}, "__tests__/template.marko", 0, {
		input_user: ["input.user"],
		input_card: ["input.card"],
		input_boxed: ["input.boxed"],
		n: "1:6"
	}) || ($fg__input_user && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_user", input.user, !_server_guard($scope0_reason, 4)), _filled_guard($scope0_reason, 5) && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_card", input.card, !_server_guard($scope0_reason, 5)) && $cg__input_show && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_card#10", "input_card"), _filled_guard($scope0_reason, 7) && $ui__input_tag && _patch_write($scope0_id, "PatchMarkedWrite:input_boxed", input.boxed, !_server_guard($scope0_reason, 7)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_boxed#11", "input_boxed"));
}, 1);
