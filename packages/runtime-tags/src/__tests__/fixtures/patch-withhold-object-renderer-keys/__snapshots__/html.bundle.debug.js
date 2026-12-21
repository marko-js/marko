// tags/card.marko
const $template$2 = "<button id=toggle>toggle</button><!><!>";
const $walks$2 = " b%c";
const $setup$2 = [[], ["__tests__/tags/card.marko/effect#0"]];
_shells({ "__tests__/tags/card.marko": "__tests__/tags/card.marko !__tests__/tags/card.marko/effect#0; b%;<button id=toggle>toggle</button><!><!>" });
var card_default = _template("__tests__/tags/card.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_content = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = true;
	_html(`<button id=toggle>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "#text/0", input.content, { class: "x" }, 0, 0, 0, _write_guard($scope0_reason, 0));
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

// tags/holder.marko
const $template$1 = "<section></section>";
const $walks$1 = " b";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/holder.marko/content#0": "__tests__/tags/holder.marko/content#0,<em>held</em>",
	"__tests__/tags/holder.marko": "__tests__/tags/holder.marko; ;<section></section>"
});
var holder_default = _template("__tests__/tags/holder.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_mode = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const frag = { content: _content_resume("__tests__/tags/holder.marko/content#0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html("<em>held</em>");
	}, $scope0_id) };
	_html("<section>");
	_attr_content("#section/0", $scope0_id, input.mode ? frag.content : null, 0, 1, $scope0_reason, 0);
	_html(`</section>${_el_mark($scope0_id, "#section/0", _write_guard($scope0_reason, 0))}`);
	$ui__input_mode && _patch_write($scope0_id, "PatchWrite:frag_content", frag.content, 1);
	_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/tags/holder.marko/setup/input_mode+frag_content#1");
	_scope($scope0_id, { frag_content: $ui__input_mode && frag.content }, "__tests__/tags/holder.marko", 0, { frag_content: ["frag.content", "1:9"] });
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<main><!></main><button class=m>m</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&D%l b`)(" b");
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/0>", $setup$1]
];
_shells({
	"__tests__/template.marko/content#1": "__tests__/template.marko/content#1",
	"__tests__/template.marko": [$setup, `;${((_w0) => `/${_w0}&D%l b`)(" b")};${((_w0) => `${_w0}<main><!></main><button class=m>m</button>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 3), $wg__input_note = _write_guard($scope0_reason, 3), $ui__input_on = _unfilled_if($scope0_reason, 2), $fg__input_mode = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_note__closures = new Set();
	let m = false;
	_set_scope_reason(6);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	holder_default({ mode: m || input.mode });
	_patch_child_end();
	_html("<main>");
	_dynamic_tag($scope0_id, "#text/1", _client_renders($scope0_reason, 2) ? 0 : input.on ? card_default : "div", {}, 10, _content_resume("__tests__/template.marko/content#1", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<em>${_text_mark($scope1_id, "#text/0", input.note, $wg__input_note, $scope0_reason, 3)}</em>`);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_note#2", $cg__input_note);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_note__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "6:6"), $cg__input_note && "__tests__/template.marko/subscribe/input_note#2", $wg__input_note);
		$wg__input_note || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_note#5", "input_note"), { input_note: input.note })]), 0, _write_guard($scope0_reason, 2), $scope0_reason, 2);
	_html(`</main><button class=m>m</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	!_client_guard($scope0_reason, 1) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_mode+m#4", $fg__input_mode && "input_mode");
	_patch_let($scope0_id, "__tests__/template.marko/fill/m#3", m);
	_scope($scope0_id, {
		input_mode: input.mode,
		input_note: _write_if($scope0_reason, 2) && ($ui__input_on || _unfilled_if($scope0_reason, 3)) && input.note,
		m,
		"#childScope/0": _existing_scope($childScope),
		"ClosureScopes:input_note/10": _write_if($scope0_reason, 3) && $input_note__closures
	}, "__tests__/template.marko", 0, {
		input_mode: ["input.mode"],
		input_note: ["input.note"],
		m: "3:6"
	}) || ($fg__input_mode && _patch_write($scope0_id, "PatchMarkedWrite:input_mode", input.mode, !_server_guard($scope0_reason, 1)), _filled_guard($scope0_reason, 3) && $ui__input_on && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note, !_server_guard($scope0_reason, 3)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_note#5", "input_note"));
}, 1);
