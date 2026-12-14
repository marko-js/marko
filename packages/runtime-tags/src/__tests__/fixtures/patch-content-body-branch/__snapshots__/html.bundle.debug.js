// tags/card/index.marko
const $template$1 = "<section><h2> </h2><!></section>";
const $walks$1 = "E l%l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/card/index.marko": "__tests__/tags/card/index.marko;E l%;<section><h2> </h2><!></section>" });
var card_default = _template("__tests__/tags/card/index.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<section><h2>${_text_mark($scope0_id, "#text/0", input.title, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</h2>`);
	_dynamic_tag($scope0_id, "#text/1", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	_html("</section>");
	_scope($scope0_id, {}, "__tests__/tags/card/index.marko", 0);
});

// template.marko
const $template = "<main></main>";
const $walks = " b";
const $setup = [[]];
_shells({
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content;b%;<!><!><!>",
	"__tests__/template.marko": "__tests__/template.marko; ;<main></main>",
	"__tests__/template.marko_1*shell": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1)};${$template$1}`],
	"__tests__/template.marko_3*shell": "__tests__/template.marko_3*shell;Db%;<em>A:<!></em>",
	"__tests__/template.marko_4*shell": "__tests__/template.marko_4*shell;Db%;<strong>B:<!></strong>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 6), $wg__input_note = _write_guard($scope0_reason, 6), $wi__input_show__OR__input_alt__OR__input_note = _write_if($scope0_reason, 1), $ui__input_alt = _unfilled_if($scope0_reason, 5), $ui__input_show = _unfilled_if($scope0_reason, 3), $cg__input_alt = _client_guard($scope0_reason, 5), $wg__input_alt = _write_guard($scope0_reason, 5), $wg__input_show = _write_guard($scope0_reason, 3), $wi__input_show = _write_if($scope0_reason, 3), $ui__input_note = _unfilled_if($scope0_reason, 6), $ui__input_show__OR__input_alt = _unfilled_if($scope0_reason, 0), $cg__input_show = _client_guard($scope0_reason, 3), $fg__input_title = _filled_guard($scope0_reason, 4), $wi__input_note = _write_if($scope0_reason, 6);
	const $scope0_id = _scope_id();
	let $input_note__closures;
	let $input_alt__closures;
	_html("<main>");
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_note__closures ||= new Set();
			$input_alt__closures ||= new Set();
			_set_scope_reason(_updates_from($scope0_reason, 4) << 1);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			card_default({
				title: input.title,
				content: _content("__tests__/template.marko_2*content", () => {
					const $scope2_reason = _scope_reason();
					const $scope2_id = _scope_id();
					_if(() => {
						if (input.alt) {
							const $scope3_id = _scope_id();
							_html(`<em>A:${_text_mark($scope3_id, "#text/0", input.note, $wg__input_note * 2, $scope0_reason, 6)}</em>`);
							$cg__input_note && _patch_render($scope3_id, "__tests__/template.marko_3_input_note#0:6/subscribe");
							_subscribe(_unfilled_if($scope0_reason, 6) && $input_note__closures, _scope($scope3_id, { _: $wi__input_show__OR__input_alt__OR__input_note && _scope_with_id($scope2_id) }, "__tests__/template.marko", "4:8"), $cg__input_note && "__tests__/template.marko_3_input_note#0:6/subscribe", $wg__input_note);
							$wg__input_note || _resume_branch($scope3_id);
							return 0;
						} else {
							const $scope4_id = _scope_id();
							_html(`<strong>B:${_text_mark($scope4_id, "#text/0", input.note, $wg__input_note * 2, $scope0_reason, 6)}</strong>`);
							$cg__input_note && _patch_render($scope4_id, "__tests__/template.marko_4_input_note#0:6/subscribe");
							_subscribe(_unfilled_if($scope0_reason, 6) && $input_note__closures, _scope($scope4_id, {
								_: $wi__input_show__OR__input_alt__OR__input_note && _scope_with_id($scope2_id),
								"ClosureSignalIndex:input_note/9": $wi__input_note && 1
							}, "__tests__/template.marko", "7:8"), $cg__input_note && "__tests__/template.marko_4_input_note#0:6/subscribe", $wg__input_note);
							$wg__input_note || _resume_branch($scope4_id);
							return 1;
						}
					}, $scope2_id, "#text/0", 1, $wg__input_alt, 1, 0, 0, ["__tests__/template.marko_3*shell", "__tests__/template.marko_4*shell"], $scope0_reason, 5);
					$cg__input_alt && _patch_render($scope2_id, "__tests__/template.marko_2_input_alt#0:5/subscribe");
					$wi__input_show__OR__input_alt__OR__input_note && _subscribe(_unfilled_if($scope0_reason, 5) && $input_alt__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "3:6"), $cg__input_alt && "__tests__/template.marko_2_input_alt#0:5/subscribe", $wg__input_alt);
					$wg__input_alt || $wi__input_show__OR__input_alt__OR__input_note && _resume_branch($scope2_id);
				}, $scope1_id, 0)
			});
			_patch_child_end();
			_client_guard($scope0_reason, 4) && _patch_render($scope1_id, "__tests__/template.marko_1_input_title#0:4/setup");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 2) && _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "2:4");
			return 0;
		}
	}, $scope0_id, "#main/0", 1, $wg__input_show, 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 3);
	_html(`</main>${_el_mark($scope0_id, "#main/0", $wg__input_show)}`);
	$fg__input_title && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko_1_input_title#0:4/setup", "input_title");
	_scope($scope0_id, {
		input_title: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 4)) && input.title,
		input_alt: $wi__input_show && ($ui__input_show || $ui__input_alt) && input.alt,
		input_note: _write_if($scope0_reason, 0) && ($ui__input_show__OR__input_alt || $ui__input_note) && input.note,
		"ClosureScopes:input_note/9": $wi__input_note && ($ui__input_note || $ui__input_show || $ui__input_alt) && $input_note__closures,
		"ClosureScopes:input_alt/8": _write_if($scope0_reason, 5) && ($ui__input_alt || $ui__input_show) && $input_alt__closures
	}, "__tests__/template.marko", 0, {
		input_title: ["input.title"],
		input_alt: ["input.alt"],
		input_note: ["input.note"]
	}) || ($fg__input_title && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !_server_guard($scope0_reason, 4)), _filled_guard($scope0_reason, 5) && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_alt", input.alt, !_server_guard($scope0_reason, 5)) && $cg__input_show && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_alt#5/subscribers", "input_alt"), _filled_guard($scope0_reason, 6) && $ui__input_show__OR__input_alt && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note, !_server_guard($scope0_reason, 6)) && ($cg__input_show || $cg__input_alt) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_note#6/subscribers", "input_note"));
}, 1);
