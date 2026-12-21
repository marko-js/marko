// template.marko
const $template = "<main><!></main>";
const $walks = "D%l";
const $setup = [[]];
_shells({
	"__tests__/template.marko/content#6": "__tests__/template.marko/content#6",
	"__tests__/template.marko/content#4": "__tests__/template.marko/content#4 !__tests__/template.marko/effect#5",
	"__tests__/template.marko/content#2": "__tests__/template.marko/content#2",
	"__tests__/template.marko/content#0": "__tests__/template.marko/content#0",
	"__tests__/template.marko": "__tests__/template.marko;D%;<main><!></main>",
	"__tests__/template.marko/shell#12": "__tests__/template.marko/shell#12;b%;<!><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_a = _client_guard($scope0_reason, 4), $wg__input_a = _write_guard($scope0_reason, 4), $cg__input_b = _client_guard($scope0_reason, 5), $wg__input_b = _write_guard($scope0_reason, 5), $ui__input_on = _unfilled_if($scope0_reason, 3), $wi__input_on = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_a__closures = new Set();
	const $input_b__closures = new Set();
	const Wrap = { content: _content_resume("__tests__/template.marko/content#4", ({ item }) => {
		const $scope3_id = _scope_id();
		const $scope3_reason = _scope_reason(), $wg__item = _write_guard($scope3_reason, 0);
		_patch_write($scope3_id, "PatchMarkedWrite:item", item);
		let open = true;
		_html(`<button class=toggle>t</button>${_el_mark($scope3_id, "#button/0")}`);
		_if(() => {
			if (open) {
				const $scope4_id = _scope_id();
				_for_of(item, (it) => {
					const $scope5_id = _scope_id();
					_dynamic_tag($scope5_id, "#text/0", it, {}, 0, 0, 0, $wg__item);
					_write_if($scope3_reason, 0) && _scope($scope5_id, {}, "__tests__/template.marko", "4:13");
				}, 0, $scope4_id, "#text/0", $wg__item, $wg__item);
				_scope($scope4_id, {}, "__tests__/template.marko", "4:4");
				return 0;
			}
		}, $scope3_id, "#text/1");
		_script($scope3_id, "__tests__/template.marko/effect#5");
		_patch_render($scope3_id, "__tests__/template.marko/setup/item#11", "item");
		_patch_let($scope3_id, "__tests__/template.marko/fill/open#10", open);
		_scope($scope3_id, {
			item,
			open
		}, "__tests__/template.marko", "1:2", {
			item: "1:16",
			open: "2:8"
		});
	}, $scope0_id) };
	const Plain = { content: _content_resume("__tests__/template.marko/content#6", ({ item }) => {
		const $scope6_id = _scope_id();
		const $scope6_reason = _scope_reason();
		_for_of(item, (it) => {
			const $scope7_id = _scope_id();
			_dynamic_tag($scope7_id, "#text/0", it, {}, 10, 0, 0, _write_guard($scope6_reason, 0));
			_write_if($scope6_reason, 0) && _scope($scope7_id, {}, "__tests__/template.marko", "7:4");
		}, 0, $scope6_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#12");
		_scope($scope6_id, {}, "__tests__/template.marko", "6:2");
	}, $scope0_id) };
	_html("<main>");
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 3) ? 0 : input.on ? Wrap : Plain, { item: attrTags(attrTag({ content: _content_resume("__tests__/template.marko/content#0", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html(`<em>${_text_mark($scope1_id, "#text/0", input.a, $wg__input_a, $scope0_reason, 4)}</em>`);
		_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_a#1", $cg__input_a);
		_subscribe(_unfilled_if($scope0_reason, 4) && $input_a__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "11:6"), $cg__input_a && "__tests__/template.marko/subscribe/input_a#1", $wg__input_a);
		$wg__input_a || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "PatchMarkedWrite:input_a", input.a) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_a#8", "input_a"), { input_a: input.a })]) }), { content: _content_resume("__tests__/template.marko/content#2", () => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_html(`<b>${_text_mark($scope2_id, "#text/0", input.b, $wg__input_b, $scope0_reason, 5)}</b>`);
		_unfilled_if($scope0_reason, 5) && _patch_subscribe($scope2_id, "__tests__/template.marko/subscribe/input_b#3", $cg__input_b);
		_subscribe(_unfilled_if($scope0_reason, 5) && $input_b__closures, _scope($scope2_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "12:6"), $cg__input_b && "__tests__/template.marko/subscribe/input_b#3", $wg__input_b);
		$wg__input_b || _resume_branch($scope2_id);
	}, $scope0_id, ($scope2) => [$scope2 && ($scope0_page || _filled_guard($scope0_reason, 5) && _patch_write($scope0_id, "PatchMarkedWrite:input_b", input.b) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_b#9", "input_b"), { input_b: input.b })]) }) }, 17, 0, 0, _write_guard($scope0_reason, 3), $scope0_reason, 3);
	_html("</main>");
	$ui__input_on && _patch_write($scope0_id, "PatchWrite:Wrap", Wrap, 1);
	$ui__input_on && _patch_write($scope0_id, "PatchWrite:Plain", Plain, 1);
	_client_guard($scope0_reason, 3) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_on+Wrap+Plain#7");
	_scope($scope0_id, {
		input_a: $wi__input_on && ($ui__input_on || _unfilled_if($scope0_reason, 4)) && input.a,
		input_b: $wi__input_on && ($ui__input_on || _unfilled_if($scope0_reason, 5)) && input.b,
		Wrap: $ui__input_on && Wrap,
		Plain: $ui__input_on && Plain,
		"ClosureScopes:input_a/9": _write_if($scope0_reason, 4) && $input_a__closures,
		"ClosureScopes:input_b/10": _write_if($scope0_reason, 5) && $input_b__closures
	}, "__tests__/template.marko", 0, {
		input_a: ["input.a"],
		input_b: ["input.b"],
		Wrap: "1:9",
		Plain: "6:9"
	}) || (_filled_guard($scope0_reason, 4) && $ui__input_on && _patch_write($scope0_id, "PatchMarkedWrite:input_a", input.a, !_server_guard($scope0_reason, 4)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_a#8", "input_a"), _filled_guard($scope0_reason, 5) && $ui__input_on && _patch_write($scope0_id, "PatchMarkedWrite:input_b", input.b, !_server_guard($scope0_reason, 5)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_b#9", "input_b"));
}, 1);
