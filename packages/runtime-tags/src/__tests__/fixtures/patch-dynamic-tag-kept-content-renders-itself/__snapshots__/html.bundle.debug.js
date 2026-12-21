// tags/card.marko
const $template$1 = "<button>toggle</button><!><!>";
const $walks$1 = " b%c";
const $setup$1 = [[], ["__tests__/tags/card.marko/effect#0"]];
_shells({ "__tests__/tags/card.marko": "__tests__/tags/card.marko !__tests__/tags/card.marko/effect#0; b%;<button>toggle</button><!><!>" });
var card_default = _template("__tests__/tags/card.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_content = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = false;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "#text/0", input.content, { depth: 1 }, 0, 0, 0, _write_guard($scope0_reason, 0));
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
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko/content#0": "__tests__/template.marko/content#0",
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#5": "__tests__/template.marko/shell#5;b%;<!><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_flat = _updates_from($scope0_reason, 3), $cg__input_flat = _client_guard($scope0_reason, 3), $wg__input_flat = _write_guard($scope0_reason, 3), $wi__input_flat__OR__input_plain = _write_if($scope0_reason, 0), $cg__input_note = _client_guard($scope0_reason, 2), $wg__input_note = _write_guard($scope0_reason, 2), $ui__input_flat__OR__input_plain = _unfilled_if($scope0_reason, 0), $ui__input_flat2 = _unfilled_if($scope0_reason, 3), $ui__input_plain = _unfilled_if($scope0_reason, 4);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_flat__closures = new Set();
	const $input_note__closures = new Set();
	const Tree = { content: _content_resume("__tests__/template.marko/content#0", ({ depth }) => {
		const $scope1_id = _scope_id(), $ui__input_flat = _unfilled_if($scope0_reason, 3);
		const $scope1_reason = _scope_reason(), $wg__depth = _write_guard($scope1_reason, 0), $wi__depth = _write_if($scope1_reason, 0);
		$ui__input_flat && _patch_write($scope1_id, "PatchMarkedWrite:depth", depth);
		_html(`<i>${_text_mark($scope1_id, "#text/0", input.note, $wg__input_note, $scope0_reason, 2)}</i>`);
		_if(() => {
			if (depth) {
				const $scope2_id = _scope_id();
				_dynamic_tag($scope2_id, "#text/0", _client_renders((2 | $uf__input_flat) << 1, 0) ? 0 : input.flat ? "hr" : Tree, { depth: depth - 1 }, 1, 0, 0, $wg__input_flat || $wg__depth, (2 | $uf__input_flat) << 1, 0);
				_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope2_id, "__tests__/template.marko/subscribe/input_flat#2");
				_patch_render($scope2_id, "__tests__/template.marko/setup/input_flat+Tree+depth#8", "^depth" + (_filled_guard($scope0_reason, 3) ? " ^^input_flat" : ""), (2 | $uf__input_flat) << 1, 0);
				($wi__input_flat__OR__input_plain || $wi__depth) && _subscribe(_unfilled_if($scope0_reason, 3) && $input_flat__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "4:4"), $cg__input_flat && "__tests__/template.marko/subscribe/input_flat#2", $wg__input_flat || $wg__depth);
				$wg__input_flat || $wg__depth || ($wi__input_flat__OR__input_plain || $wi__depth) && _resume_branch($scope2_id);
				return 0;
			}
		}, $scope1_id, "#text/1", 1, $wg__depth, 1, 0, 0, ["__tests__/template.marko/shell#5"]);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_note#1", $cg__input_note);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_note__closures, _scope($scope1_id, {
			depth: $ui__input_flat && depth,
			_: (_write_if($scope0_reason, 1) || $wi__depth) && _scope_with_id($scope0_id)
		}, "__tests__/template.marko", "2:2", { depth: "2:16" }), $cg__input_note && "__tests__/template.marko/subscribe/input_note#1", $wg__input_note || $wg__depth);
		$wg__input_note || $wg__depth || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || (_filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_note#4", "input_note"), _filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "PatchMarkedWrite:input_flat", input.flat) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_flat#6", "input_flat"), _patch_write($scope0_id, "PatchWrite:Tree", Tree)), {
		Tree,
		input_flat: input.flat,
		input_note: input.note
	})]) };
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 4) ? 0 : input.plain ? "div" : card_default, { content: Tree }, 9, 0, 0, _write_guard($scope0_reason, 4), $scope0_reason, 4);
	$ui__input_flat__OR__input_plain && _patch_write($scope0_id, "PatchWrite:Tree", Tree, 1);
	_client_guard($scope0_reason, 4) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_plain+Tree#3");
	_scope($scope0_id, {
		input_note: $wi__input_flat__OR__input_plain && ($ui__input_flat__OR__input_plain || _unfilled_if($scope0_reason, 2)) && input.note,
		input_flat: _write_if($scope0_reason, 4) && ($ui__input_plain || $ui__input_flat2) && input.flat,
		Tree: ($ui__input_flat__OR__input_plain || $ui__input_flat2 || $ui__input_plain) && Tree,
		"ClosureScopes:input_flat/9": _write_if($scope0_reason, 3) && $input_flat__closures,
		"ClosureScopes:input_note/8": _write_if($scope0_reason, 2) && $input_note__closures
	}, "__tests__/template.marko", 0, {
		input_note: ["input.note"],
		input_flat: ["input.flat"],
		Tree: "2:9"
	}) || (_filled_guard($scope0_reason, 2) && $ui__input_flat__OR__input_plain && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_note#4", "input_note"), _filled_guard($scope0_reason, 3) && $ui__input_plain && _patch_write($scope0_id, "PatchMarkedWrite:input_flat", input.flat, !_server_guard($scope0_reason, 3)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_flat#6", "input_flat"));
}, 1);
