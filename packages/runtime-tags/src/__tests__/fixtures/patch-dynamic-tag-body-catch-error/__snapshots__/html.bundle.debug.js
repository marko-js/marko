// tags/card.marko
const $template$1 = "<button id=toggle>fail</button><!><!>";
const $walks$1 = " b%c";
function boom() {
	throw new Error("boom");
}
const $setup$1 = [[[
	"PatchTryBody:#text/1",
	"__tests__/tags/card.marko_3*content",
	"__tests__/tags/card.marko_1*content"
]], ["__tests__/tags/card.marko_0"]];
_shells({
	"__tests__/tags/card.marko_3*content": "__tests__/tags/card.marko_3*content __tests__/tags/card.marko_3_fail#0:5/subscribe;b%;<!><!><!>",
	"__tests__/tags/card.marko_1*content": "__tests__/tags/card.marko_1*content",
	"__tests__/tags/card.marko": [$setup$1, "; b%;<button id=toggle>fail</button><!><!>"],
	"__tests__/tags/card.marko_2*shell": "__tests__/tags/card.marko_2*shell;b%;<!><!><!>"
});
var card_default = _template("__tests__/tags/card.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_content = _client_guard($scope0_reason, 0), $wg__input_content = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_content__closures = new Set();
	const $fail__closures = new Set();
	let fail = false;
	_html(`<button id=toggle>fail</button>${_el_mark($scope0_id, "#button/0")}`);
	_try($scope0_id, "#text/1", () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_if(() => {
			if (fail) {
				const $scope4_id = _scope_id();
				_html(_escape(boom()));
				_scope($scope4_id, {}, "__tests__/tags/card.marko", "13:4");
				return 0;
			}
		}, $scope3_id, "#text/0");
		_subscribe($fail__closures, _scope($scope3_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/card.marko", "6:2"), "__tests__/tags/card.marko_3_fail#0:5/subscribe");
	}, void 0, (err) => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html(`<i>${_text_mark($scope1_id, "#text/0", err.message, 1, 4, 0)}</i>`);
		_if(() => {
			if (err) {
				const $scope2_id = _scope_id();
				_dynamic_tag($scope2_id, "#text/0", input.content, {}, 2, 0, 0, $wg__input_content, $scope0_reason, 0);
				_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "__tests__/tags/card.marko_2_input_content#0:4/subscribe", $cg__input_content);
				_subscribe(_unfilled_if($scope0_reason, 0) && $input_content__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/tags/card.marko", "9:6"), $cg__input_content && "__tests__/tags/card.marko_2_input_content#0:4/subscribe", $wg__input_content);
				$wg__input_content || _resume_branch($scope2_id);
				return 0;
			}
		}, $scope1_id, "#text/1", 1, _write_guard($scope1_reason, 0), 1, 0, 0, ["__tests__/tags/card.marko_2*shell"]);
		_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/card.marko", "7:4");
	}, 0, "__tests__/tags/card.marko_1*content", "__tests__/tags/card.marko_3*content");
	_script($scope0_id, "__tests__/tags/card.marko_0");
	_patch_let($scope0_id, "__tests__/tags/card.marko_0_fail#5/fill", fail);
	_scope($scope0_id, {
		input_content: input.content,
		"ClosureScopes:input_content/6": _write_if($scope0_reason, 0) && $input_content__closures,
		"ClosureScopes:fail/7": $fail__closures
	}, "__tests__/tags/card.marko", 0, { input_content: ["input.content"] }) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/tags/card.marko_0_input_content#4/subscribers", "input_content");
});

// template.marko
const $template = "<main><!></main>";
const $walks = "D%l";
const $setup = [[]];
_shells({
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content",
	"__tests__/template.marko": "__tests__/template.marko;D%;<main><!></main>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 2), $wg__input_note = _write_guard($scope0_reason, 2), $ui__input_on = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_note__closures = new Set();
	_html("<main>");
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 1) ? 0 : input.on ? card_default : "div", {}, 2, _content_resume("__tests__/template.marko_1*content", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<em>${_text_mark($scope1_id, "#text/0", input.note, $wg__input_note, $scope0_reason, 2)}</em>`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_note#0:4/subscribe", $cg__input_note);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_note__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:6"), $cg__input_note && "__tests__/template.marko_1_input_note#0:4/subscribe", $wg__input_note);
		$wg__input_note || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => $scope0_page ? [{ input_note: input.note }] : []), 0, _write_guard($scope0_reason, 1), $scope0_reason, 1, 0, void 0, 0, 0, "__tests__/template.marko_1*content");
	_html("</main>");
	_scope($scope0_id, {
		input_note: _write_if($scope0_reason, 1) && ($ui__input_on || _unfilled_if($scope0_reason, 2)) && input.note,
		"ClosureScopes:input_note/5": _write_if($scope0_reason, 2) && $input_note__closures
	}, "__tests__/template.marko", 0, { input_note: ["input.note"] }) || _filled_guard($scope0_reason, 2) && (_client_branch_if("__tests__/template.marko_1*content", $scope0_id) || $ui__input_on) && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_note#4/subscribers", "input_note");
}, 1);
