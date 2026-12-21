// tags/field.marko
const $template$1 = "<label> </label><input>";
const $walks$1 = " D l b";
const $setup$1 = [[]];
_shells({ "__tests__/tags/field.marko": "__tests__/tags/field.marko; D l ;<label> </label><input>" });
var field_default = _template("__tests__/tags/field.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const uid = input.uid || _id("uid");
	_html(`<label${_attr("for", uid, $scope0_id, "#label/0", $scope0_reason, 1)}>${_text_mark($scope0_id, "#text/1", input.name, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</label>${_el_mark($scope0_id, "#label/0", _write_guard($scope0_reason, 1))}<input${_attr("id", uid, $scope0_id, "#input/2", $scope0_reason, 1)}${_attr("aria-describedby", input.heading, $scope0_id, "#input/2", $scope0_reason, 3)}>${_el_mark($scope0_id, "#input/2", _write_guard($scope0_reason, 0))}`);
	_scope($scope0_id, {}, "__tests__/tags/field.marko", 0);
});

// template.marko
const $template = "<h1>Fields</h1><label>second</label><input><!><label>local</label><input><button>toggle</button>";
const $walks = " b b b%b b b b";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0; b b b%b b b ;<h1>Fields</h1><label>second</label><input><!><label>local</label><input><button>toggle</button>",
	"__tests__/template.marko/shell#2": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1)};${$template$1}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_items = _unfilled_if($scope0_reason, 2), $fg__input_heading = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const heading = input.heading || _id("heading");
	const second = _id("second");
	_html(`<h1${_attr("id", heading, $scope0_id, "#h1/0", $scope0_reason, 1)}>Fields</h1>${_el_mark($scope0_id, "#h1/0", _write_guard($scope0_reason, 1))}<label${_attr("for", second, $scope0_id, "#label/1", 0, 0)}>second</label><input${_attr("id", second, $scope0_id, "#input/2", 0, 0)}>`);
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 2) << 3 | _updates_from($scope0_reason, 1) << 7);
		const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
		field_default({
			name: item.key,
			uid: item.uid,
			heading
		});
		_patch_child_end();
		_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko/setup/heading#3");
		_scope($scope1_id, {
			_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
			"#childScope/0": _existing_scope($childScope)
		}, "__tests__/template.marko", "3:2");
	}, "key", $scope0_id, "#text/3", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#2", $scope0_reason, 2);
	let local = "given";
	const localId = local || _id("localId");
	_html(`<label${_attr("for", localId)}>local</label>${_el_mark($scope0_id, "#label/4")}<input${_attr("id", localId)}>${_el_mark($scope0_id, "#input/5")}<button>toggle</button>${_el_mark($scope0_id, "#button/6")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	$fg__input_heading && _client_guard($scope0_reason, 2) && _patch_render($scope0_id, "__tests__/template.marko/setup/heading#3", "heading");
	_patch_let($scope0_id, "__tests__/template.marko/fill/local#1", local);
	_scope($scope0_id, {
		heading: _write_if($scope0_reason, 2) && ($ui__input_items || _unfilled_if($scope0_reason, 1)) && heading,
		local
	}, "__tests__/template.marko", 0, {
		heading: "1:5",
		local: "4:6"
	}) || $fg__input_heading && $ui__input_items && _patch_write($scope0_id, "PatchMarkedWrite:heading", heading, !_server_guard($scope0_reason, 1));
}, 1);
