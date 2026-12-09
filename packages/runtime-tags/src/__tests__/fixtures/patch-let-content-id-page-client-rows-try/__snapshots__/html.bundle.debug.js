// tags/card.marko
const $template$1 = "<section><!></section>";
const $walks$1 = "D%l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/card.marko": "__tests__/tags/card.marko;D%;<section><!></section>" });
var card_default = _template("__tests__/tags/card.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<section>");
	_dynamic_tag($scope0_id, "#text/0", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</section>");
	_scope($scope0_id, {}, "__tests__/tags/card.marko", 0);
});

// template.marko
const $template = "<button>x</button><!><!>";
const $walks = " b%c";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content",
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0; b%;<button>x</button><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0), $wg__input_label = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const Field = { content: _content_resume("__tests__/template.marko_1*content", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		const uid = _id("uid");
		_html(`<input${_attr("id", uid, $scope1_id, "#input/0", 0, 0)}><label${_attr("for", uid, $scope1_id, "#label/1", 0, 0)}>${_text_mark($scope1_id, "#text/2", input.label, $wg__input_label, $scope0_reason, 0)}</label>`);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_label#0:4/subscribe", $cg__input_label);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "1:2"), $cg__input_label && "__tests__/template.marko_1_input_label#0:4/subscribe", $wg__input_label);
		$wg__input_label || _resume_branch($scope1_id);
	}, $scope0_id) };
	let rows = [Field, Field];
	_html(`<button>x</button>${_el_mark($scope0_id, "#button/0")}`);
	_for_of(rows, (field) => {
		const $scope2_id = _scope_id();
		const $for_content__field__closures = new Set();
		_try($scope2_id, "#text/0", () => {
			_scope_reason();
			const $scope3_id = _scope_id();
			_set_scope_reason(2);
			const $childScope = _peek_scope_id($scope3_id, "#childScope/0", 0);
			card_default({ content: field });
			_patch_child_end();
			_subscribe($for_content__field__closures, _scope($scope3_id, {
				_: _scope_with_id($scope2_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "8:22"), "__tests__/template.marko_3_field#2:2/subscribe", 0);
			_resume_branch($scope3_id);
		}, void 0, () => {
			_scope_reason();
			const $scope4_id = _scope_id();
			_html("error");
		}, 0, "__tests__/template.marko_4*content");
		_scope($scope2_id, { "ClosureScopes:field/8": $for_content__field__closures }, "__tests__/template.marko", "8:2");
	}, 0, $scope0_id, "#text/1");
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_rows#6/fill", rows);
	_scope($scope0_id, {
		input_label: input.label,
		"ClosureScopes:input_label/7": _write_if($scope0_reason, 0) && $input_label__closures
	}, "__tests__/template.marko", 0, { input_label: ["input.label"] }) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_label#4/subscribers", "input_label");
}, 1);
