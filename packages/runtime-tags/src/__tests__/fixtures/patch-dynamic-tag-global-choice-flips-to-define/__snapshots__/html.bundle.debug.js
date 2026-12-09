// tags/fwd.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/fwd.marko_2*content": "__tests__/tags/fwd.marko_2*content;D%;<div class=wrap><!></div>",
	"__tests__/tags/fwd.marko_1*content": "__tests__/tags/fwd.marko_1*content;b%;<!><!><!>",
	"__tests__/tags/fwd.marko": "__tests__/tags/fwd.marko;b%;<!><!><!>"
});
var fwd_default = _template("__tests__/tags/fwd.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_content = _client_guard($scope0_reason, 0), $wg__input_content = _write_guard($scope0_reason, 0), $wi__input_content = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_content__closures = new Set();
	const $global$1 = $global();
	const Wrap = { content: _content_resume("__tests__/tags/fwd.marko_2*content", ({ content }) => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason();
		_html("<div class=wrap>");
		_dynamic_tag($scope2_id, "#text/0", content, {}, 2, 0, 0, _write_guard($scope2_reason, 0));
		_html("</div>");
		_write_if($scope2_reason, 0) && _scope($scope2_id, {}, "__tests__/tags/fwd.marko", "1:2");
	}, $scope0_id) };
	_dynamic_tag($scope0_id, "#text/0", $global$1.p ? "p" : Wrap, {}, 18, _content_resume("__tests__/tags/fwd.marko_1*content", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_dynamic_tag($scope1_id, "#text/0", input.content, {}, 10, 0, 0, $wg__input_content, $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/tags/fwd.marko_1_input_content#0:3/subscribe", $cg__input_content);
		$wi__input_content && _subscribe(_unfilled_if($scope0_reason, 0) && $input_content__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/fwd.marko", "4:4"), $cg__input_content && "__tests__/tags/fwd.marko_1_input_content#0:3/subscribe", $wg__input_content);
	}, $scope0_id, ($scope) => $scope0_page ? [{ input_content: input.content }] : []), 0, $scope0_page, void 0, void 0, 0, void 0, 0, 0, "__tests__/tags/fwd.marko_1*content");
	_fill_global_subscribe("__tests__/tags/fwd.marko_0_Wrap#4_$global_p#10", $scope0_id);
	_unfilled_if() && _patch_write($scope0_id, "PatchWrite:Wrap", Wrap, 1);
	_scope($scope0_id, {
		input_content: $scope0_page && (_unfilled_if($scope0_reason, 0) || _unfilled_if()) && input.content,
		Wrap: _unfilled_if() && Wrap,
		"ClosureScopes:input_content/5": $wi__input_content && $input_content__closures
	}, "__tests__/tags/fwd.marko", 0, {
		input_content: ["input.content"],
		Wrap: "1:9"
	}) || _filled_guard($scope0_reason, 0) && (_client_branch_if("__tests__/tags/fwd.marko_1*content", $scope0_id) || _unfilled_if()) && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/tags/fwd.marko_0_input_content#3/subscribers", "input_content");
});

// template.marko
const $template = "<!><!><button class=toggle>toggle</button>";
const $walks = "b%b b";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content,<em>x</em>",
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0;b%b ;<!><!><button class=toggle>toggle</button>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let open = true;
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_set_scope_reason(0);
			_patch_child(0, "#childScope/0");
			fwd_default({ content: _content_resume("__tests__/template.marko_2*content", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				_html("<em>x</em>");
			}, $scope1_id) });
			_patch_child_end();
			_scope($scope1_id, {}, "__tests__/template.marko", "2:2");
			return 0;
		}
	}, $scope0_id, "#text/0");
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_open#2/fill", open);
	_scope($scope0_id, { open }, "__tests__/template.marko", 0, { open: "1:6" });
}, 1);
