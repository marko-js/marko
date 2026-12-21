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
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#3": "__tests__/template.marko/shell#3;D ;<b> </b>"
});
function $format(unit) {
	return unit.toUpperCase();
}
_resume("__tests__/template.marko/fn/$format#0", $format);
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_card = _client_guard($scope0_reason, 0), $wi__input_card = _write_if($scope0_reason, 0), $ui__input_card = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const units = ["kg", "lb"];
	const format = $format;
	const Units = { content: _content_resume("__tests__/template.marko/content#1", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_for_of(units, (unit) => {
			const $scope2_id = _scope_id();
			_html(`<b>${_text_mark($scope2_id, "#text/0", format(unit), 0, 0, 0)}</b>`);
			!$cg__input_card && _unfilled_if() && _patch_write($scope0_id, "PatchWrite:format", format);
			_scope($scope2_id, { _: $wi__input_card && _scope_with_id($scope1_id) }, "__tests__/template.marko", "6:4");
		}, 0, $scope1_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#3", 0, 0);
		!$cg__input_card && _unfilled_if() && _patch_write($scope0_id, "PatchWrite:units", units);
		_scope($scope1_id, { _: $wi__input_card && _scope_with_id($scope0_id) }, "__tests__/template.marko", "5:2");
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || (_patch_write($scope0_id, "PatchWrite:units", units), _patch_write($scope0_id, "PatchWrite:format", format)), {
		format,
		units
	})]) };
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : input.card ? card_default : note_default, { content: Units.content }, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	$ui__input_card && _patch_write($scope0_id, "PatchWrite:units", units, 1);
	$ui__input_card && _patch_write($scope0_id, "PatchWrite:format", format, 1);
	$ui__input_card && _patch_write($scope0_id, "PatchWrite:Units_content", Units.content, 1);
	$cg__input_card && _patch_render($scope0_id, "__tests__/template.marko/setup/input_card+Units_content#2");
	_scope($scope0_id, {
		units: $ui__input_card && units,
		format: $ui__input_card && format,
		Units_content: $ui__input_card && Units.content
	}, "__tests__/template.marko", 0, {
		units: "3:8",
		format: "4:8",
		Units_content: ["Units.content", "5:9"]
	});
}, 1);
