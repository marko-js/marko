// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko/content#2": "__tests__/template.marko/content#2 !__tests__/template.marko/effect#3",
	"__tests__/template.marko/content#0": "__tests__/template.marko/content#0",
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 2), $wg__input_label = _write_guard($scope0_reason, 2), $ui__input_card__OR__input_tag = _unfilled_if($scope0_reason, 0), $fg__input_card = _filled_guard($scope0_reason, 3), $fg__input_tag = _filled_guard($scope0_reason, 4);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_label__closures = new Set();
	const Card = { content: _content_resume("__tests__/template.marko/content#2", ({ label, content }) => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason();
		_patch_write($scope2_id, "PatchMarkedWrite:content", content);
		let open = true;
		_html(`<button class=toggle>t</button>${_el_mark($scope2_id, "#button/0")}<p>${_text_mark($scope2_id, "#text/1", label, 1, 4, 0)}`);
		_if(() => {
			if (open) {
				const $scope3_id = _scope_id();
				_dynamic_tag($scope3_id, "#text/0", content, {}, 0, 0, 0, _write_guard($scope2_reason, 0));
				_scope($scope3_id, {}, "__tests__/template.marko", "4:15");
				return 0;
			}
		}, $scope2_id, "#text/2");
		_html("</p>");
		_script($scope2_id, "__tests__/template.marko/effect#3");
		_patch_render($scope2_id, "__tests__/template.marko/setup/content#7", "content");
		_patch_let($scope2_id, "__tests__/template.marko/fill/open#6", open);
		_scope($scope2_id, {
			content,
			open
		}, "__tests__/template.marko", "1:2", {
			content: "1:23",
			open: "2:8"
		});
	}, $scope0_id) };
	const Label = { content: _content_resume("__tests__/template.marko/content#0", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<em>${_text_mark($scope1_id, "#text/0", input.label, $wg__input_label, $scope0_reason, 2)}</em>`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_label#1", $cg__input_label);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "6:2"), $cg__input_label && "__tests__/template.marko/subscribe/input_label#1", $wg__input_label);
		$wg__input_label || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_label#5", "input_label"), { input_label: input.label })]) };
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : input.card ? Card : "span", {
		label: input.tag,
		content: Label
	}, 9, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	$ui__input_card__OR__input_tag && _patch_write($scope0_id, "PatchWrite:Card", Card, 1);
	$ui__input_card__OR__input_tag && _patch_write($scope0_id, "PatchWrite:Label", Label, 1);
	_patch_render($scope0_id, "__tests__/template.marko/setup/input_card+input_tag+Card+Label#4", (($fg__input_card ? " input_card" : "") + ($fg__input_tag ? " input_tag" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_label: _write_if($scope0_reason, 0) && ($ui__input_card__OR__input_tag || _unfilled_if($scope0_reason, 2)) && input.label,
		input_card: _write_if($scope0_reason, 4) && $ui__input_card__OR__input_tag && input.card,
		input_tag: _write_if($scope0_reason, 3) && $ui__input_card__OR__input_tag && input.tag,
		Card: $ui__input_card__OR__input_tag && Card,
		Label: $ui__input_card__OR__input_tag && Label,
		"ClosureScopes:input_label/9": _write_if($scope0_reason, 2) && $input_label__closures
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		input_card: ["input.card"],
		input_tag: ["input.tag"],
		Card: "1:9",
		Label: "6:9"
	}) || (_filled_guard($scope0_reason, 2) && $ui__input_card__OR__input_tag && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_label#5", "input_label"), $fg__input_card && _unfilled_if($scope0_reason, 4) && _patch_write($scope0_id, "PatchMarkedWrite:input_card", input.card, !_server_guard($scope0_reason, 3)), $fg__input_tag && _unfilled_if($scope0_reason, 3) && _patch_write($scope0_id, "PatchMarkedWrite:input_tag", input.tag, !_server_guard($scope0_reason, 4)));
}, 1);
