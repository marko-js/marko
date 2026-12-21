// tags/card.marko
const $template$1 = "<section><button>clear</button><!><p> </p></section>";
const $walks$1 = "D b%bD m";
const $setup$1 = [[], ["__tests__/tags/card.marko/effect#0"]];
_shells({ "__tests__/tags/card.marko": "__tests__/tags/card.marko !__tests__/tags/card.marko/effect#0;D b%bD ;<section><button>clear</button><!><p> </p></section>" });
var card_default = _template("__tests__/tags/card.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let c = input.content;
	_html(`<section><button>clear</button>${_el_mark($scope0_id, "#button/0")}`);
	_dynamic_tag($scope0_id, "#text/1", _client_renders($scope0_reason, 0) ? 0 : c, {}, 2, 0, 0, 1, _client_guard($scope0_reason, 0) << 1, 0, 1);
	_html(`<p>${_text_mark($scope0_id, "#text/2", input.user.name, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</p></section>`);
	_script($scope0_id, "__tests__/tags/card.marko/effect#0");
	_scope($scope0_id, {}, "__tests__/tags/card.marko", 0);
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#3": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1)};${$template$1}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_rows = _write_guard($scope0_reason, 0), $wg__input_label = _write_guard($scope0_reason, 1), $wi__input_rows = _write_if($scope0_reason, 0), $sg__input_label = _server_guard($scope0_reason, 1), $wi__input_label = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let $input_label__closures;
	_for_of(input.rows, (row) => {
		const $scope1_id = _scope_id();
		$input_label__closures ||= new Set();
		const $for_content__row_id__closures = new Set();
		_filled_guard($scope0_reason, 0) && _patch_write($scope1_id, "PatchMarkedWrite:row_id", row?.id, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope1_id, "__tests__/template.marko/subscribers/row_id#5", "row_id");
		_set_scope_reason(_updates_from($scope0_reason, 0) << 3);
		const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
		card_default({
			user: row.user,
			content: _content_resume("__tests__/template.marko/content#0", () => {
				const $scope2_reason = _scope_reason();
				const $scope2_id = _scope_id();
				_html(`<em>${_text_mark($scope2_id, "#text/0", row.id, $wg__input_rows)} ${_text_mark($scope2_id, "#text/1", input.label, $wg__input_label * 2)}</em>`);
				_client_guard($scope0_reason, 1) && _patch_render($scope2_id, "__tests__/template.marko/subscribe/input_label#1");
				_client_guard($scope0_reason, 0) && _patch_render($scope2_id, "__tests__/template.marko/subscribe/row_id#2");
				_subscribe($wi__input_rows && $for_content__row_id__closures, _subscribe($wi__input_label && $input_label__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "1:26"), "__tests__/template.marko/subscribe/input_label#1", $wg__input_rows || $wg__input_label), "__tests__/template.marko/subscribe/row_id#2", $wg__input_rows || $wg__input_label);
			}, $scope1_id)
		});
		_patch_child_end();
		_scope($scope1_id, {
			row_id: row?.id,
			_: _scope_with_id($scope0_id),
			"ClosureScopes:row_id/6": $wi__input_rows && $for_content__row_id__closures,
			"#childScope/0": _existing_scope($childScope)
		}, "__tests__/template.marko", "1:2", { row_id: ["row.id", "1:6"] });
	}, 0, $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#3", $scope0_reason, 0);
	_scope($scope0_id, {
		input_label: (!$sg__input_label || _unfilled_if($scope0_reason, 0) || $input_label__closures) && input.label,
		"ClosureScopes:input_label/5": $wi__input_label && $input_label__closures
	}, "__tests__/template.marko", 0, { input_label: ["input.label"] }) || _filled_guard($scope0_reason, 1) && (!$sg__input_label || _unfilled_if($scope0_reason, 0) || $input_label__closures) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !$sg__input_label) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_label#4", "input_label");
}, 1);
