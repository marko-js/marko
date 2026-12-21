// tags/rowsy.marko
const $template$1 = "<button> </button><!><!>";
const $walks$1 = " D l%c";
const $setup$1 = [[], ["__tests__/tags/rowsy.marko/effect#0"]];
_shells({
	"__tests__/tags/rowsy.marko/content#4": "__tests__/tags/rowsy.marko/content#4",
	"__tests__/tags/rowsy.marko/content#1": "__tests__/tags/rowsy.marko/content#1 __tests__/tags/rowsy.marko/subscribe/n#3",
	"__tests__/tags/rowsy.marko": "__tests__/tags/rowsy.marko !__tests__/tags/rowsy.marko/effect#0; D l%;<button> </button><!><!>",
	"__tests__/tags/rowsy.marko/shell#7": "__tests__/tags/rowsy.marko/shell#7;b%;<!><!><!>",
	"__tests__/tags/rowsy.marko/shell#10": "__tests__/tags/rowsy.marko/shell#10;b%;<!><!><!>"
});
var rowsy_default = _template("__tests__/tags/rowsy.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 1), $cg__input_tags__OR__input_card = _client_guard($scope0_reason, 0), $wi__input_tags__OR__input_card = _write_if($scope0_reason, 0), $ui__input_tags__OR__input_card = _unfilled_if($scope0_reason, 0), $fg__input_card = _filled_guard($scope0_reason, 3);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_label__closures = new Set();
	const $n__closures = new Set();
	const Card = { content: _content_resume("__tests__/tags/rowsy.marko/content#4", ({ label, content }) => {
		const $scope3_id = _scope_id();
		const $scope3_reason = _scope_reason();
		_html(`<p>${_text_mark($scope3_id, "#text/0", label, 1, 4, 0)}`);
		_if(() => {
			if (label) {
				const $scope4_id = _scope_id();
				_dynamic_tag($scope4_id, "#text/0", content, {}, 2, 0, 0, _write_guard($scope3_reason, 2));
				_write_if($scope3_reason, 0) && _scope($scope4_id, { _: _write_if($scope3_reason, 2) && _scope_with_id($scope3_id) }, "__tests__/tags/rowsy.marko", "2:15");
				return 0;
			}
		}, $scope3_id, "#text/1", 1, _write_guard($scope3_reason, 1), 1, 0, 0, ["__tests__/tags/rowsy.marko/shell#10"]);
		_html("</p>");
		_scope($scope3_id, { content: _unfilled_if($scope3_reason, 1) && content }, "__tests__/tags/rowsy.marko", "1:2", { content: "1:23" });
	}, $scope0_id) };
	let n = 0;
	const Label = { content: _content_resume("__tests__/tags/rowsy.marko/content#1", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<em>${_text_mark($scope1_id, "#text/0", input.label, _write_guard($scope0_reason, 1), $scope0_reason, 1)} ${_text_mark($scope1_id, "#text/1", n, 2)}</em>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/tags/rowsy.marko/subscribe/input_label#2", $cg__input_label);
		_subscribe($n__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/rowsy.marko", "5:2"), $cg__input_label && "__tests__/tags/rowsy.marko/subscribe/input_label#2"), "__tests__/tags/rowsy.marko/subscribe/n#3");
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label) && _patch_subscribers($scope0_id, "__tests__/tags/rowsy.marko/subscribers/input_label#6", "input_label"), { input_label: input.label })]) };
	_html(`<button>${_text_mark($scope0_id, "#text/1", n)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_for_of(input.tags, (tag) => {
		const $scope2_id = _scope_id(), $fg__input_tags = _filled_guard($scope0_reason, 2);
		$fg__input_tags && _unfilled_if($scope0_reason, 3) && _patch_write($scope2_id, "PatchMarkedWrite:tag", tag, !_server_guard($scope0_reason, 2));
		_dynamic_tag($scope2_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : input.card ? Card : "span", {
			label: tag,
			content: Label
		}, 9, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
		!$cg__input_tags__OR__input_card && _unfilled_if() && _patch_write($scope0_id, "PatchWrite:Card", Card);
		!$cg__input_tags__OR__input_card && _unfilled_if() && _patch_write($scope0_id, "PatchWrite:Label", Label);
		_patch_render($scope2_id, "__tests__/tags/rowsy.marko/setup/input_card+Card+Label+tag#9", ((_filled_guard($scope0_reason, 3) ? " ^input_card" : "") + ($fg__input_tags ? " tag" : "")).slice(1), $scope0_reason, 0);
		$wi__input_tags__OR__input_card && _scope($scope2_id, {
			tag: _write_if($scope0_reason, 3) && _unfilled_if($scope0_reason, 0) && tag,
			_: _scope_with_id($scope0_id)
		}, "__tests__/tags/rowsy.marko", "7:2", { tag: "7:6" });
	}, 0, $scope0_id, "#text/2", 1, 1, 1, 0, 0, "__tests__/tags/rowsy.marko/shell#7", $scope0_reason, 2);
	_script($scope0_id, "__tests__/tags/rowsy.marko/effect#0");
	$ui__input_tags__OR__input_card && _patch_write($scope0_id, "PatchWrite:Card", Card, 1);
	$ui__input_tags__OR__input_card && _patch_write($scope0_id, "PatchWrite:Label", Label, 1);
	$fg__input_card && _client_guard($scope0_reason, 2) && _patch_render($scope0_id, "__tests__/tags/rowsy.marko/setup/input_card#8", "input_card");
	_patch_let($scope0_id, "__tests__/tags/rowsy.marko/fill/n#5", n);
	_scope($scope0_id, {
		input_label: $wi__input_tags__OR__input_card && ($ui__input_tags__OR__input_card || _unfilled_if($scope0_reason, 1)) && input.label,
		input_card: _write_if($scope0_reason, 2) && $ui__input_tags__OR__input_card && input.card,
		Card: $ui__input_tags__OR__input_card && Card,
		n,
		Label: $ui__input_tags__OR__input_card && Label,
		"ClosureScopes:input_label/11": _write_if($scope0_reason, 1) && $input_label__closures,
		"ClosureScopes:n/14": $n__closures
	}, "__tests__/tags/rowsy.marko", 0, {
		input_label: ["input.label"],
		input_card: ["input.card"],
		Card: "1:9",
		n: "4:6",
		Label: "5:9"
	}) || (_filled_guard($scope0_reason, 1) && $ui__input_tags__OR__input_card && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "__tests__/tags/rowsy.marko/subscribers/input_label#6", "input_label"), $fg__input_card && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_card", input.card, !_server_guard($scope0_reason, 3)));
});

// template.marko
const $template = "<!><!><button class=c>c</button>";
const $walks = "b%b b";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;b%b ;<!><!><button class=c>c</button>",
	"__tests__/template.marko/shell#2": [[
		["__tests__/template.marko/setup/card#5"],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&b`)($walks$1)};${/*@__PURE__*/ ((_w0) => `${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $wi__input_show = _write_if($scope0_reason, 0), $fg__input_label = _filled_guard($scope0_reason, 1), $fg__input_tags = _filled_guard($scope0_reason, 2), $cg__input_show = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let card = true;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(134 | (_updates_from($scope0_reason, 1) << 3 | _updates_from($scope0_reason, 2) << 5));
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			rowsy_default({
				card,
				label: input.label,
				tags: input.tags
			});
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_label#3");
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_tags#4");
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "2:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#2"], $scope0_reason, 0);
	_html(`<button class=c>c</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	$fg__input_label && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko/setup/input_label#3", "input_label");
	$fg__input_tags && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko/setup/input_tags#4", "input_tags");
	_patch_let($scope0_id, "__tests__/template.marko/fill/card#1", card);
	_scope($scope0_id, {
		input_label: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.label,
		input_tags: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.tags,
		card
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		input_tags: ["input.tags"],
		card: "1:6"
	}) || ($fg__input_label && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 1)), $fg__input_tags && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_tags", input.tags, !_server_guard($scope0_reason, 2)));
}, 1);
