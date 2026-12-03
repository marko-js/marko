// tags/locale.marko
const fallback = "en";
var locale_default = _template("__tests__/tags/locale.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	const $shared = _shared("__tests__/tags/locale.marko_0_#shared#2/shared", () => {
		const $scope1_id = _scope_id();
		let locale = $global$1.locale || fallback;
		const $return = locale;
		_scope($scope1_id, { "#TagVariableChange": _resume_scoped(function(next) {
			locale = next;
		}, "__tests__/tags/locale.marko_1/valueChange", $scope1_id) || void 0 }, "__tests__/tags/locale.marko", "3:2");
		_resume_branch($scope1_id);
		return $return;
	});
	let locale = _shared_return($shared);
	_shared_var($scope0_id, "#scopeOffset/3", $shared, "__tests__/tags/locale.marko_0_locale#4/var");
	_shared_scope($scope0_id, "#shared/2", $shared);
	_html(`<button>${_text_mark($scope0_id, "#text/1", locale)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/locale.marko_0");
	_scope($scope0_id, {}, "__tests__/tags/locale.marko", 0);
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	locale_default({});
	locale_default({});
}, 1);
