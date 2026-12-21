// tags/wrap.marko
const $template$1 = "<div><!></div>";
const $walks$1 = "D%l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/wrap.marko": "__tests__/tags/wrap.marko;D%;<div><!></div>" });
var wrap_default = _template("__tests__/tags/wrap.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div>");
	_dynamic_tag($scope0_id, "#text/0", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</div>");
	_scope($scope0_id, {}, "__tests__/tags/wrap.marko", 0);
});

// template.marko
const $template = "<!><!><button> </button>";
const $walks = "b%b D l";
const $setup = [[], ["__tests__/template.marko/effect#1"]];
_shells({
	"__tests__/template.marko/content#2": "__tests__/template.marko/content#2;=ClosureScopes:2;",
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#1;b%b D ;<!><!><button> </button>",
	"__tests__/template.marko/shell#3": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)("D%l")};${$template$1}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let read = "none";
	_for_of(input.rows, (row) => {
		const $scope1_id = _scope_id();
		const $wrap_content__subscribers = new Set();
		_set_scope_reason(0);
		const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
		wrap_default({ content: _content("__tests__/template.marko/content#2", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			const label = _resume_scoped(() => row.id, "__tests__/template.marko/fn/$label#0", $scope2_id);
			_patch_write($scope2_id, "PatchWrite:label", label, 1);
			_subscribe($wrap_content__subscribers, _scope($scope2_id, {
				label,
				_: _scope_with_id($scope1_id)
			}, "__tests__/template.marko", "3:4", { label: "4:12" }));
			_debug_assert_hoist(label);
		}, $scope1_id, 0) });
		_patch_child_end();
		_scope($scope1_id, {
			"#LoopKey": row?.id,
			"ClosureScopes:2": $wrap_content__subscribers,
			"#childScope/0": _existing_scope($childScope)
		}, "__tests__/template.marko", "2:2", { "#LoopKey": ["row.id", "2:6"] });
	}, "id", $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#3", $scope0_reason, 0);
	_html(`<button>${_text_mark($scope0_id, "#text/2", read, 1, 0, 0)}</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
