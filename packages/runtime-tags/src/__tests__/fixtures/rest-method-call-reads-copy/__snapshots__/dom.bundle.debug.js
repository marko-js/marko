// template.marko
const $template = "<!><!><p><!> <!></p>";
const $walks = "b%bD%c%l";
function rows() {
	return [{
		active: true,
		id: "i",
		isActive() {
			return String(this.active);
		}
	}];
}
function count() {
	return this.length;
}
const $for_content__rest = ($scope, rest) => {
	_text($scope["#text/1"], String(rest.hasOwnProperty("active")));
	_text($scope["#text/2"], rest.isActive());
};
const $for_content__$params = ($scope, $temp) => $for_content__$temp($scope, $temp);
const $for_content__$temp = ($scope, $temp) => {
	$for_content__rest($scope, (({ active, ...rest }) => rest)($temp));
	_text($scope["#text/0"], $temp.id);
};
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<p><!> <!> <!></p>", "D%c%c%", 0, $for_content__$params);
const $pattern2 = ($scope, $pattern) => {
	$others($scope, (([, ...others]) => others)($pattern));
	_text($scope["#text/1"], $pattern[0]?.name);
};
function $setup($scope) {
	$for($scope, [rows()]);
	$pattern2($scope, [count, count]);
}
const $others = ($scope, others) => _text($scope["#text/2"], others[0]());
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
