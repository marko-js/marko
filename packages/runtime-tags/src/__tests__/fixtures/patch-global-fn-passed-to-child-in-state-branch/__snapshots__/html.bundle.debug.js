// tags/fmt-view.marko
const $template$1 = "<em> </em>";
const $walks$1 = "D l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/fmt-view.marko": "__tests__/tags/fmt-view.marko;D ;<em> </em>" });
var fmt_view_default = _template("__tests__/tags/fmt-view.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $global$2 = $global();
	_html(`<em>${_text_mark($scope0_id, "#text/0", input.fn($global$2.brand), 1, (2 | $uf__input) << 1, 0)}</em>`);
	_fill_global_subscribe("__tests__/tags/fmt-view.marko/global/$global_brand#0", $scope0_id, _client_guard($scope0_reason, 0));
	_filled_guard($scope0_reason, 0) && _unfilled_if((2 | $uf__input) << 1, 0) && _patch_write($scope0_id, "PatchWrite:input", input, 1);
	_scope($scope0_id, { input: (_unfilled_if($scope0_reason, 0) || _unfilled_if()) && input }, "__tests__/tags/fmt-view.marko", 0, { input: 0 });
});

// template.marko
const $template = "<!><!><button>t</button>";
const $walks = "b%b b";
const $setup = [[], ["__tests__/template.marko/effect#1"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#1;b%b ;<!><!><button>t</button>" });
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	let open = true;
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			const unit = $global$1.unit;
			const fmt = _bind_resume((b) => b + unit, "__tests__/template.marko/fn/$fmt#0", $scope1_id);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			fmt_view_default({ fn: fmt });
			_patch_child_end();
			_fill_global_subscribe("__tests__/template.marko/global/$global_unit#3", $scope1_id);
			_scope($scope1_id, {
				unit: $scope0_page && unit,
				"#childScope/0": $scope0_page && _existing_scope($childScope)
			}, "__tests__/template.marko", "2:2", { unit: "3:10" });
			return 0;
		}
	}, $scope0_id, "#text/0", 1, 1, 0, 0, 1);
	_html(`<button>t</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_patch_let($scope0_id, "__tests__/template.marko/fill/open#2", open);
	_scope($scope0_id, { open }, "__tests__/template.marko", 0, { open: "1:6" });
}, 1);
