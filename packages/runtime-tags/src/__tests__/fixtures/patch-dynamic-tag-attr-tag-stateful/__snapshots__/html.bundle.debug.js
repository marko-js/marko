// template.marko
const $template = "<main><!></main>";
const $walks = "D%l";
const $setup = [[]];
_shells({
	"__tests__/template.marko/content#4": "__tests__/template.marko/content#4",
	"__tests__/template.marko/content#2": "__tests__/template.marko/content#2 !__tests__/template.marko/effect#3",
	"__tests__/template.marko/content#0": "__tests__/template.marko/content#0",
	"__tests__/template.marko": "__tests__/template.marko;D%;<main><!></main>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 2), $wg__input_note = _write_guard($scope0_reason, 2), $ui__input_on = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_note__closures = new Set();
	const Wrap = { content: _content_resume("__tests__/template.marko/content#2", ({ item }) => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason();
		_patch_write($scope2_id, "PatchMarkedWrite:item", item);
		let open = true;
		_html(`<button class=toggle>t</button>${_el_mark($scope2_id, "#button/0")}`);
		_if(() => {
			if (open) {
				const $scope3_id = _scope_id();
				_dynamic_tag($scope3_id, "#text/0", item, {}, 0, 0, 0, _write_guard($scope2_reason, 0));
				_scope($scope3_id, {}, "__tests__/template.marko", "4:4");
				return 0;
			}
		}, $scope2_id, "#text/1");
		_script($scope2_id, "__tests__/template.marko/effect#3");
		_patch_render($scope2_id, "__tests__/template.marko/setup/item#8", "item");
		_patch_let($scope2_id, "__tests__/template.marko/fill/open#7", open);
		_scope($scope2_id, {
			item,
			open
		}, "__tests__/template.marko", "1:2", {
			item: "1:16",
			open: "2:8"
		});
	}, $scope0_id) };
	const Plain = { content: _content_resume("__tests__/template.marko/content#4", ({ item }) => {
		const $scope4_id = _scope_id();
		const $scope4_reason = _scope_reason();
		_dynamic_tag($scope4_id, "#text/0", item, {}, 10, 0, 0, _write_guard($scope4_reason, 0));
		_write_if($scope4_reason, 0) && _scope($scope4_id, {}, "__tests__/template.marko", "6:2");
	}, $scope0_id) };
	_html("<main>");
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 1) ? 0 : input.on ? Wrap : Plain, { item: attrTag({ content: _content_resume("__tests__/template.marko/content#0", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html(`<em>${_text_mark($scope1_id, "#text/0", input.note, $wg__input_note, $scope0_reason, 2)}</em>`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_note#1", $cg__input_note);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_note__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "11:6"), $cg__input_note && "__tests__/template.marko/subscribe/input_note#1", $wg__input_note);
		$wg__input_note || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_note#6", "input_note"), { input_note: input.note })]) }) }, 17, 0, 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	_html("</main>");
	$ui__input_on && _patch_write($scope0_id, "PatchWrite:Wrap", Wrap, 1);
	$ui__input_on && _patch_write($scope0_id, "PatchWrite:Plain", Plain, 1);
	_client_guard($scope0_reason, 1) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_on+Wrap+Plain#5");
	_scope($scope0_id, {
		input_note: _write_if($scope0_reason, 1) && ($ui__input_on || _unfilled_if($scope0_reason, 2)) && input.note,
		Wrap: $ui__input_on && Wrap,
		Plain: $ui__input_on && Plain,
		"ClosureScopes:input_note/8": _write_if($scope0_reason, 2) && $input_note__closures
	}, "__tests__/template.marko", 0, {
		input_note: ["input.note"],
		Wrap: "1:9",
		Plain: "6:9"
	}) || _filled_guard($scope0_reason, 2) && $ui__input_on && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_note#6", "input_note");
}, 1);
