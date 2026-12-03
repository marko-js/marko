// tags/locale.marko
const fallback = "en";
var locale_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	const $shared = _shared("b1", () => {
		const $scope1_id = _scope_id();
		let locale = $global$1.locale || fallback;
		const $return = locale;
		_scope($scope1_id, { U: _resume_scoped(function(next) {
			locale = next;
		}, "b0", $scope1_id) || void 0 });
		_resume_branch($scope1_id);
		return $return;
	});
	let locale = _shared_return($shared);
	_shared_var($scope0_id, "d", $shared, "b2");
	_shared_scope($scope0_id, "c", $shared);
	_html(`<button>${_text_mark($scope0_id, "b", locale)}</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b3");
	_scope($scope0_id, {});
});

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	_scope_id();
	locale_default({});
	locale_default({});
}, 1);
