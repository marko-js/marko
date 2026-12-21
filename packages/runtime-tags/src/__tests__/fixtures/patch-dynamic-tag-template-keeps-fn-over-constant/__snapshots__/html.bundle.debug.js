// tags/card.marko
const $template$2 = "<button>toggle</button><!><!>";
const $walks$2 = " b%c";
const $setup$2 = [[], ["__tests__/tags/card.marko/effect#0"]];
_shells({ "__tests__/tags/card.marko": "__tests__/tags/card.marko !__tests__/tags/card.marko/effect#0; b%;<button>toggle</button><!><!>" });
var card_default = _template("__tests__/tags/card.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_content = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = false;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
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

// tags/note.marko
const $template$1 = "<p>note</p>";
const $walks$1 = "b";
const $setup$1 = [[]];
_shells({ "__tests__/tags/note.marko": "__tests__/tags/note.marko,<p>note</p>" });
var note_default = _template("__tests__/tags/note.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<p>note</p>");
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko/content#1": "__tests__/template.marko/content#1",
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_unit = _client_guard($scope0_reason, 1), $wg__input_unit = _write_guard($scope0_reason, 1), $wi__input_unit__OR__input_card = _write_if($scope0_reason, 0), $ui__input_unit = _unfilled_if($scope0_reason, 1), $ui__input_card = _unfilled_if($scope0_reason, 2), $ui__input_unit__OR__input_card = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_unit__closures = new Set();
	const names = {
		kg: "Kilos",
		lb: "Pounds"
	};
	const label = _resume_scoped((unit) => names[unit], "__tests__/template.marko/fn/$label#0", $scope0_id);
	const Units = { content: _content_resume("__tests__/template.marko/content#1", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<b>${_text_mark($scope1_id, "#text/0", label(input.unit), $wg__input_unit, $scope0_reason, 1)}</b>`);
		!_client_guard($scope0_reason, 0) && _unfilled_if() && _patch_write($scope0_id, "PatchWrite:label", label);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_unit#2");
		$cg__input_unit && _patch_render($scope1_id, "__tests__/template.marko/setup/input_unit+label#5");
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_unit__closures, _scope($scope1_id, { _: $wi__input_unit__OR__input_card && _scope_with_id($scope0_id) }, "__tests__/template.marko", "5:2"), $cg__input_unit && "__tests__/template.marko/subscribe/input_unit#2", $wg__input_unit);
		$wg__input_unit || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || (_filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_unit", input.unit) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_unit#4", "input_unit"), _patch_write($scope0_id, "PatchWrite:label", label)), {
		label,
		input_unit: input.unit
	})]) };
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 2) ? 0 : input.card ? card_default : note_default, { content: Units.content }, 1, 0, 0, _write_guard($scope0_reason, 2), $scope0_reason, 2);
	$ui__input_unit__OR__input_card && _patch_write($scope0_id, "PatchWrite:names", names, 1);
	$ui__input_unit__OR__input_card && _patch_write($scope0_id, "PatchWrite:label", label, 1);
	$ui__input_card && _patch_write($scope0_id, "PatchWrite:Units_content", Units.content, 1);
	_client_guard($scope0_reason, 2) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_card+Units_content#3");
	_scope($scope0_id, {
		input_unit: _write_if($scope0_reason, 2) && ($ui__input_card || $ui__input_unit) && input.unit,
		names: $wi__input_unit__OR__input_card && names,
		label: ($ui__input_unit__OR__input_card || $ui__input_unit) && label,
		Units_content: $ui__input_card && Units.content,
		"ClosureScopes:input_unit/10": _write_if($scope0_reason, 1) && $input_unit__closures
	}, "__tests__/template.marko", 0, {
		input_unit: ["input.unit"],
		names: "3:8",
		label: "4:8",
		Units_content: ["Units.content", "5:9"]
	}) || _filled_guard($scope0_reason, 1) && $ui__input_card && _patch_write($scope0_id, "PatchMarkedWrite:input_unit", input.unit, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_unit#4", "input_unit");
}, 1);
