// tags/store.marko
const $template$1 = "";
const $walks$1 = "";
const $setup$1 = [[]];
_shells({ "__tests__/tags/store.marko": "^__tests__/tags/store.marko !," });
_stateful_return("__tests__/tags/store.marko");
var store_default = _template("__tests__/tags/store.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let last = 0;
	const $return = {
		last,
		set: _resume_scoped(function(next) {
			last = next;
		}, "__tests__/tags/store.marko/fn/$_return#0", $scope0_id)
	};
	_patch_let($scope0_id, "__tests__/tags/store.marko/fill/last#1", last);
	return $return;
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#4": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `0${_w0}& D l bD%c%l%c`)("")};${/*@__PURE__*/ ((_w0) => `${_w0}<label> </label><input><p><!>:<!></p><!><!>`)("")}`],
	"__tests__/template.marko/shell#5": "__tests__/template.marko/shell#5;b%;<!><!><!>",
	"__tests__/template.marko/shell#7": "__tests__/template.marko/shell#7 __tests__/template.marko/subscribe/store_set#3!__tests__/template.marko/effect#2;Db%l ;<span>Seen <!></span><button>+</button>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_show = _client_guard($scope0_reason, 0), $wg__input_show = _write_guard($scope0_reason, 0), $wi__input_show = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let $input_show__closures;
	_for_of(["x", "y"], (name) => {
		const $scope1_id = _scope_id(), $ui__input_show2 = _unfilled_if($scope0_reason, 0);
		let $for_content__store_set__closures;
		$input_show__closures ||= new Set();
		const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0, 1);
		let store = store_default({});
		_var($scope1_id, "#scopeOffset/1", $childScope, "__tests__/template.marko/var/store#0");
		_patch_child_end();
		const uid = _id("uid");
		_html(`<label${_attr("for", uid, $scope1_id, "#label/2", 0, 0)}>${_text_mark($scope1_id, "#text/3", name, 0, 0, 0)}</label><input${_attr("id", uid, $scope1_id, "#input/4", 0, 0)}><p>${_text_mark($scope1_id, "#text/5", name, 0, 0, 0)}:${_text_mark($scope1_id, "#text/6", store.last, 2)}</p>`);
		_for_of(["y", "x"], (other) => {
			const $scope2_id = _scope_id(), $ui__input_show = _unfilled_if($scope0_reason, 0);
			$for_content__store_set__closures ||= new Set();
			_if(() => {
				if (input.show && other === name) {
					const $scope3_id = _scope_id();
					let count = 0;
					_html(`<span>Seen ${_text_mark($scope3_id, "#text/0", count, 2)}</span><button>+</button>${_el_mark($scope3_id, "#button/1")}`);
					_script($scope3_id, "__tests__/template.marko/effect#2");
					const $countChange = store.set || void 0;
					_patch_let($scope3_id, "__tests__/template.marko/fill/count#8", count, $countChange, 0, 0);
					_subscribe($for_content__store_set__closures, _scope($scope3_id, {
						count,
						_: _scope_with_id($scope2_id),
						"TagVariableChange:count": $countChange
					}, "__tests__/template.marko", "6:6", {
						count: "7:12",
						"TagVariableChange:count": ["countChange", "7:12"]
					}), "__tests__/template.marko/subscribe/store_set#3");
					return 0;
				}
			}, $scope2_id, "#text/0", 1, $wg__input_show, 1, 0, 0, ["__tests__/template.marko/shell#7"], $scope0_reason, 0);
			$ui__input_show && _patch_write($scope2_id, "PatchWrite:other", other, 1);
			_unfilled_if($scope0_reason, 0) && $cg__input_show && _patch_subscribe($scope2_id, "__tests__/template.marko/subscribe/input_show#1");
			$cg__input_show && _patch_render($scope2_id, "__tests__/template.marko/setup/input_show+name+other#6");
			_subscribe($ui__input_show && $input_show__closures, _scope($scope2_id, {
				other: $ui__input_show && other,
				_: _scope_with_id($scope1_id)
			}, "__tests__/template.marko", "5:4", { other: "5:8" }), $cg__input_show && "__tests__/template.marko/subscribe/input_show#1", $wg__input_show);
		}, 0, $scope1_id, "#text/7", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#5", 0, 0);
		$ui__input_show2 && _patch_write($scope1_id, "PatchWrite:name", name, 1);
		_scope($scope1_id, {
			name: $ui__input_show2 && name,
			store_set: $wi__input_show && store?.set,
			_: $wi__input_show && _scope_with_id($scope0_id),
			"#childScope/0": _existing_scope($childScope),
			"ClosureScopes:store_set/15": $for_content__store_set__closures
		}, "__tests__/template.marko", "1:2", {
			name: "1:6",
			store_set: ["store.set", "2:10"]
		});
	}, 0, $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#4", 0, 0);
	_scope($scope0_id, { "ClosureScopes:input_show/4": $wi__input_show && _unfilled_if($scope0_reason, 0) && $input_show__closures }, "__tests__/template.marko", 0);
}, 1);
