// tags/large-label.marko
_shells({ b: "b;D%c%c%;<strong><!> <!> <!></strong>" });
var large_label_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<strong>${_text_mark($scope0_id, "a", input.message, _write_guard($scope0_reason, 0), $scope0_reason, 0)} ${_text_mark($scope0_id, "b", input.count, _write_guard($scope0_reason, 1) * 2, $scope0_reason, 1)} ${_text_mark($scope0_id, "c", input.label, _write_guard($scope0_reason, 2) * 2, $scope0_reason, 2)}</strong>`);
	_scope($scope0_id, {});
});

// tags/small-label.marko
_shells({ c: "c;D%c%c%;<small><!> <!> <!></small>" });
var small_label_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<small>${_text_mark($scope0_id, "a", input.message, _write_guard($scope0_reason, 0), $scope0_reason, 0)} ${_text_mark($scope0_id, "b", input.count, _write_guard($scope0_reason, 1) * 2, $scope0_reason, 1)} ${_text_mark($scope0_id, "c", input.label, _write_guard($scope0_reason, 2) * 2, $scope0_reason, 2)}</small>`);
	_scope($scope0_id, {});
});

// template.marko
function boom(error) {
	throw error;
}
const $setup = [[[
	"Tc",
	"a10",
	"a1"
]], ["a0"]];
_shells({
	a10: "a10;D ;<p> </p>",
	a1: "a1 a4",
	a: [$setup, "; D l%;<button> </button><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_large = _client_guard($scope0_reason, 1), $cg__input_label = _client_guard($scope0_reason, 2), $cg__input_error = _client_guard($scope0_reason, 3), $wg__input_error = _write_guard($scope0_reason, 3), $wi__input_error = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_large__closures = /* @__PURE__ */ new Set();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $count__closures = /* @__PURE__ */ new Set();
	const $input_error__closures = /* @__PURE__ */ new Set();
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "b", count)}</button>${_el_mark($scope0_id, "a")}`);
	_try($scope0_id, "c", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "a", input.error ? boom(input.error) : "ok", $wg__input_error, $scope0_reason, 3)}</p>`);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope2_id, "a5", $cg__input_error);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_error__closures, _scope($scope2_id, { _: $wi__input_error && _scope_with_id($scope0_id) }), $cg__input_error && "a5", $wg__input_error);
		$wg__input_error || _resume_branch($scope2_id);
	}, void 0, (err) => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_patch_write($scope1_id, "xd", err?.message);
		_dynamic_tag($scope1_id, "a", _client_renders((2 | _updates_from($scope0_reason, 0)) << 1, 0) ? 0 : input.large ? large_label_default : small_label_default, {
			message: err.message,
			count,
			label: input.label
		});
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "a2");
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "a3");
		_patch_render($scope1_id, "a9", "d" + (_filled_guard($scope0_reason, 1) ? " ^f" : "") + (_filled_guard($scope0_reason, 2) ? " ^g" : ""));
		_subscribe($count__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_large__closures, _scope($scope1_id, {
			d: err?.message,
			_: _scope_with_id($scope0_id)
		}), $cg__input_large && "a2"), $cg__input_label && "a3"), "a4");
	}, 0, "a1", "a10");
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a6", count);
	_scope($scope0_id, {
		f: input.large,
		g: input.label,
		i: count,
		j: _write_if($scope0_reason, 1) && $input_large__closures,
		k: _write_if($scope0_reason, 2) && $input_label__closures,
		m: $count__closures,
		l: $wi__input_error && _unfilled_if($scope0_reason, 3) && $input_error__closures
	}) || (_filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xf", input.large, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "a7", "f"), _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xg", input.label, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "a8", "g"));
}, 1);
