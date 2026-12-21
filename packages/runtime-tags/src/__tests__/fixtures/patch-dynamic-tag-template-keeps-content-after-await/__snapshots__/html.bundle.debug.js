// tags/later.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[["PatchAwaitBody:#text/0", "__tests__/tags/later.marko/shell#1"]]];
_shells({
	"__tests__/tags/later.marko/shell#1": "__tests__/tags/later.marko/shell#1 !__tests__/tags/later.marko/effect#0; b%;<button>open</button><!><!>",
	"__tests__/tags/later.marko": [$setup$1, ";b%;<!><!><!>"]
});
var later_default = _template("__tests__/tags/later.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_await($scope0_id, "#text/0", Promise.resolve(input.content), (Content) => {
		const $scope1_id = _scope_id(), $fg__input_content = _filled_guard($scope0_reason, 0);
		$fg__input_content && _patch_write($scope1_id, "PatchMarkedWrite:Content", Content, !_server_guard($scope0_reason, 0));
		let open = false;
		_html(`<button>open</button>${_el_mark($scope1_id, "#button/0")}`);
		_if(() => {
			if (open) {
				const $scope2_id = _scope_id();
				_dynamic_tag($scope2_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : Content, {}, 0, 0, 0, _write_guard($scope0_reason, 0));
				_client_guard($scope0_reason, 0) && _patch_render($scope2_id, "__tests__/tags/later.marko/setup/Content#3");
				_scope($scope2_id, {}, "__tests__/tags/later.marko", "4:4");
				return 0;
			}
		}, $scope1_id, "#text/1");
		_script($scope1_id, "__tests__/tags/later.marko/effect#0");
		$fg__input_content && _patch_render($scope1_id, "__tests__/tags/later.marko/setup/Content#3", "Content");
		_patch_let($scope1_id, "__tests__/tags/later.marko/fill/open#2", open);
		_scope($scope1_id, {
			Content,
			open
		}, "__tests__/tags/later.marko", "1:2", {
			Content: "1:8",
			open: "2:8"
		});
	}, 1, 0, 1, $scope0_reason, 0);
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko/content#0": "__tests__/template.marko/content#0",
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 2), $wg__input_note = _write_guard($scope0_reason, 2), $ui__input_on = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_note__closures = new Set();
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 1) ? 0 : input.on ? later_default : "div", {}, 2, _content_resume("__tests__/template.marko/content#0", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<b>${_text_mark($scope1_id, "#text/0", input.note, $wg__input_note, $scope0_reason, 2)}</b>`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_note#1", $cg__input_note);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_note__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "2:4"), $cg__input_note && "__tests__/template.marko/subscribe/input_note#1", $wg__input_note);
		$wg__input_note || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_note#2", "input_note"), { input_note: input.note })]), 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	_scope($scope0_id, {
		input_note: _write_if($scope0_reason, 1) && ($ui__input_on || _unfilled_if($scope0_reason, 2)) && input.note,
		"ClosureScopes:input_note/5": _write_if($scope0_reason, 2) && $input_note__closures
	}, "__tests__/template.marko", 0, { input_note: ["input.note"] }) || _filled_guard($scope0_reason, 2) && $ui__input_on && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_note#2", "input_note");
}, 1);
