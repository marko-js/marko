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
	const $scope0_reason = _scope_reason(), $wg__input_name = _write_guard($scope0_reason, 1), $cg__input_name = _client_guard($scope0_reason, 1), $ui__input_card = _unfilled_if($scope0_reason, 2), $ui__input_name2 = _unfilled_if($scope0_reason, 1), $wi__input_card = _write_if($scope0_reason, 2), $sg__input_name = _server_guard($scope0_reason, 1), $fg__input_name = _filled_guard($scope0_reason, 1), $wi__input_name = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_name__closures = new Set();
	const $greet2__closures = new Set();
	$fg__input_name && $ui__input_card && _patch_write($scope0_id, "PatchMarkedWrite:input_name", input.name, !$sg__input_name) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_name#5", "input_name");
	const greet = _bind_resume(() => `Hi ${input.name}`, "__tests__/template.marko/fn/$greet#0", $scope0_id);
	const Hello = { content: _content_resume("__tests__/template.marko/content#1", () => {
		const $scope1_id = _scope_id(), $ui__input_name = _unfilled_if($scope0_reason, 1);
		const $scope1_reason = _scope_reason();
		_html(`<b>${_text_mark($scope1_id, "#text/0", greet(), $wg__input_name, $scope0_reason, 1)}</b> <i>${_text_mark($scope1_id, "#text/1", input.name, $wg__input_name, $scope0_reason, 1)}</i>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_name#2", $cg__input_name);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/greet#3", $cg__input_name);
		_subscribe($ui__input_name && $greet2__closures, _subscribe($ui__input_name && $input_name__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:2"), $cg__input_name && "__tests__/template.marko/subscribe/input_name#2", $wg__input_name), $cg__input_name && "__tests__/template.marko/subscribe/greet#3", $wg__input_name);
		$wg__input_name || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || (_filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_name", input.name) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_name#5", "input_name"), _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:greet", greet) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/greet#6", "greet")), {
		greet,
		input_name: input.name
	})]) };
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 2) ? 0 : input.card ? card_default : note_default, { content: Hello.content }, 1, 0, 0, _write_guard($scope0_reason, 2), $scope0_reason, 2);
	$ui__input_card && _patch_write($scope0_id, "PatchWrite:Hello_content", Hello.content, 1);
	_client_guard($scope0_reason, 2) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_card+Hello_content#4");
	_scope($scope0_id, {
		input_name: $wi__input_card && ($ui__input_card || $ui__input_name2) && input.name,
		greet: $wi__input_card && ($ui__input_card || $ui__input_name2) && greet,
		Hello_content: $ui__input_card && Hello.content,
		"ClosureScopes:input_name/9": $wi__input_name && $input_name__closures,
		"ClosureScopes:greet/10": $wi__input_name && $greet2__closures
	}, "__tests__/template.marko", 0, {
		input_name: ["input.name"],
		greet: "3:8",
		Hello_content: ["Hello.content", "4:9"]
	}) || $fg__input_name && $ui__input_card && _patch_write($scope0_id, "PatchMarkedWrite:greet", greet, !$sg__input_name) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/greet#6", "greet");
}, 1);
