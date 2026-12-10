// tags/note.marko
const $template$1 = "<span> </span>";
const $walks$1 = "D l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/note.marko": "__tests__/tags/note.marko;D ;<span> </span>" });
var note_default = _template("__tests__/tags/note.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 0), $fg__input_label = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html(`<span>${_text_mark($scope0_id, "#text/0", input.label, $wg__input_label, $scope0_reason, 0)}</span>`);
	_script($scope0_id, "__tests__/tags/note.marko_0_input_label#3", $wg__input_label, $fg__input_label);
	_scope($scope0_id, { input_label: input.label }, "__tests__/tags/note.marko", 0, { input_label: ["input.label"] }) || $fg__input_label && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 0));
	$wg__input_label || _resume_branch($scope0_id);
});

// template.marko
const $template = "<button>clicks <!></button><!><!>";
const $walks = " Db%l%c";
const $setup = [[[
	"PatchTryBody:#text/2",
	"__tests__/template.marko_1*content",
	"",
	"__tests__/template.marko_5*content"
]], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_4*content": [[
		["__tests__/template.marko_4_clicks#0:3/subscribe", "__tests__/template.marko_4_clicks#0:3_inner#2/setup"],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l")};${$template$1}`],
	"__tests__/template.marko_3*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_4*content"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko_2*content": [[[[
		"PatchTryBody:#text/2",
		"__tests__/template.marko_3*content",
		"",
		"__tests__/template.marko_6*content"
	], "__tests__/template.marko_2_clicks#0:3/subscribe"]], ";D%c%l%;<p><!> <!></p><!><!>"],
	"__tests__/template.marko_1*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_2*content"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko": [$setup, "; Db%l%;<button>clicks <!></button><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $clicks__closures = new Set();
	let clicks = 0;
	_html(`<button>clicks ${_text_mark($scope0_id, "#text/1", clicks, 2)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_try($scope0_id, "#text/2", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", resolveAfter("outer", 2), (outer) => {
			const $scope2_id = _scope_id();
			_html(`<p>${_text_mark($scope2_id, "#text/0", outer, 0, 0, 0)} ${_text_mark($scope2_id, "#text/1", clicks, 2)}</p>`);
			_try($scope2_id, "#text/2", () => {
				_scope_reason();
				const $scope3_id = _scope_id();
				_await($scope3_id, "#text/0", resolveAfter("inner", 4), (inner) => {
					const $scope4_id = _scope_id();
					_set_scope_reason(2);
					const $childScope = _peek_scope_id($scope4_id, "#childScope/0", 2);
					note_default({ label: `${inner} ${clicks}` });
					_patch_child_end();
					_patch_write($scope4_id, "PatchWrite:inner", inner, 1);
					_subscribe($clicks__closures, _scope($scope4_id, {
						inner,
						"#childScope/0": _existing_scope($childScope),
						"ClosureSignalIndex:clicks/4": 1
					}, "__tests__/template.marko", "11:8", { inner: "11:14" }), "__tests__/template.marko_4_clicks#0:3/subscribe", 0);
					_resume_branch($scope4_id);
				}, 1, 0, 1, 0, 0, 0);
				_scope($scope3_id, { _: _scope_with_id($scope2_id) }, "__tests__/template.marko", "9:6");
			}, () => {
				_scope_reason();
				const $scope6_id = _scope_id();
				_set_scope_reason(0);
				_patch_child(1, "#childScope/0");
				note_default({ label: "inner placeholder" });
				_patch_child_end();
			}, void 0, "__tests__/template.marko_6*content");
			_subscribe($clicks__closures, _scope($scope2_id, {}, "__tests__/template.marko", "7:4"), "__tests__/template.marko_2_clicks#0:3/subscribe");
		}, 1, 0, 1, 0, 0, 0);
		_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "5:2");
	}, () => {
		_scope_reason();
		const $scope5_id = _scope_id();
		_set_scope_reason(0);
		_patch_child(0, "#childScope/0");
		note_default({ label: "outer placeholder" });
		_patch_child_end();
	}, void 0, "__tests__/template.marko_5*content");
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_clicks#3/fill", clicks);
	_scope($scope0_id, {
		clicks,
		"ClosureScopes:clicks/4": $clicks__closures
	}, "__tests__/template.marko", 0, { clicks: "3:6" });
}, 1);
